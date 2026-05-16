import { NextResponse } from "next/server";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
import { connectDB } from "@/lib/db";
import Suggestion, { youtubeUrlRegex } from "@/models/Suggestion";
import ScrapeState from "@/models/ScrapeState";
import { requireAdmin } from "@/lib/adminAuth";

const ARCHIVE_URL = "https://the8bitdrummer.com/song-list-archive";
const MS_24H = 24 * 60 * 60 * 1000;

async function getStartDate(): Promise<Date | null> {
 const state = await ScrapeState.findOne();
 if (state?.lastScrapedDate) return state.lastScrapedDate;

 // No scrape state — fall back to the most recent song in the DB
 const latest = await Suggestion.findOne().sort({ datePlayed: -1 }).lean();
 return latest?.datePlayed ?? null;
}

async function runScrape(lastScrapedDate: Date | null): Promise<Date | null> {
 const browser = await puppeteer.launch({
  args: chromium.args,
  executablePath:
   process.env.NODE_ENV === "development"
    ? (process.env.CHROMIUM_EXECUTABLE_PATH ?? "/usr/bin/google-chrome-stable")
    : await chromium.executablePath(),
  headless: true,
 });
 let consecutiveEmptyMonths = 0;
 let latestDateSeen: Date | null = null;

 try {
  const page = await browser.newPage();
  await page.goto(ARCHIVE_URL, { waitUntil: "networkidle2" });

  while (consecutiveEmptyMonths < 3) {
   const buttonsData = await page.$$eval(".songs-played", (buttons) =>
    buttons.map((b) => ({
     day: b.getAttribute("data-day") ?? "",
     mon: b.getAttribute("data-mon") ?? "",
     yr: b.getAttribute("data-yr") ?? "",
    }))
   );

   if (buttonsData.length === 0) {
    consecutiveEmptyMonths++;
   } else {
    consecutiveEmptyMonths = 0;

    const datesToScrape = lastScrapedDate
     ? buttonsData.filter(({ day, mon, yr }) => {
        const date = new Date(Date.UTC(parseInt(yr), parseInt(mon) - 1, parseInt(day)));
        return date > lastScrapedDate;
       })
     : buttonsData;

    if (lastScrapedDate && datesToScrape.length === 0) break;

    for (const { day, mon, yr } of datesToScrape) {
     const button = await page.$(`.songs-played[data-day="${day}"][data-mon="${mon}"][data-yr="${yr}"]`);
     if (!button) continue;

     await button.click();
     await page.waitForSelector(".song-list");

     const songs = await page.$$eval(".song-list li.song", (items) =>
      items.map((item) => ({
       name: item.querySelector(".song-title")?.textContent?.trim() ?? "",
       link: item.querySelector(".song-link a")?.getAttribute("href") ?? "",
       suggestedBy: Array.from(item.querySelectorAll(".requested-by"))
        .map((el) => el.textContent?.trim() ?? "")
        .filter(Boolean),
      }))
     );

     const datePlayed = new Date(Date.UTC(parseInt(yr), parseInt(mon) - 1, parseInt(day)));
     if (!latestDateSeen || datePlayed > latestDateSeen) {
      latestDateSeen = datePlayed;
     }

     const merged = new Map<string, { name: string; link: string; suggestedBy: string[] }>();
     for (const s of songs) {
      if (!s.name) continue;
      const key = `${s.name}__${s.link}`;
      if (merged.has(key)) {
       merged.get(key)!.suggestedBy.push(...s.suggestedBy);
      } else {
       merged.set(key, { ...s });
      }
     }

     const songsToInsert = Array.from(merged.values())
      .filter((s) => !s.link || youtubeUrlRegex.test(s.link))
      .map((s) => ({ ...s, datePlayed }));
     if (songsToInsert.length > 0) {
      await Suggestion.insertMany(songsToInsert);
     }

     await page.click(".reset-calendar");
     await page.waitForNetworkIdle({ idleTime: 500 });
    }
   }

   await page.click(".prev-month");
   await page.waitForNetworkIdle({ idleTime: 500 });
  }
 } finally {
  await browser.close();
 }

 if (latestDateSeen) {
  await ScrapeState.findOneAndUpdate({}, { lastScrapedDate: latestDateSeen }, { upsert: true });
 }

 return latestDateSeen;
}

// Cron endpoint — called by Vercel every 24h
export async function GET() {
 await connectDB();

 const state = await ScrapeState.findOne();
 if (state?.lastRunAt) {
  const elapsed = Date.now() - new Date(state.lastRunAt).getTime();
  if (elapsed < MS_24H) {
   return NextResponse.json({ skipped: true, reason: "scraped within last 24h" });
  }
 }

 await ScrapeState.findOneAndUpdate({}, { lastRunAt: new Date() }, { upsert: true });

 const startDate = await getStartDate();
 const latestDateSeen = await runScrape(startDate);

 return NextResponse.json({ latestDateSeen });
}

// Manual trigger — admin only
export async function POST(req: Request) {
 const guard = await requireAdmin();
 if (!guard.ok) return guard.response;

 const body = await req.json().catch(() => ({}));
 const startDate: Date | null = body.lastScrapedDate ? new Date(body.lastScrapedDate) : await getStartDate();

 const latestDateSeen = await runScrape(startDate);

 return NextResponse.json({ latestDateSeen });
}
