import { NextRequest, NextResponse } from "next/server";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
import { requireAdmin } from "@/lib/adminAuth";
import { connectDB } from "@/lib/db";
import Suggestion from "@/models/Suggestion";

const ARCHIVE_URL = "https://the8bitdrummer.com/song-list-archive";

export async function POST(req: NextRequest) {
 const guard = await requireAdmin();
 if (!guard.ok) return guard.response;

 const { date } = await req.json();
 if (!date) {
  return NextResponse.json({ error: "Missing date" }, { status: 400 });
 }

 const parsed = new Date(date);
 if (isNaN(parsed.getTime())) {
  return NextResponse.json({ error: "Invalid date" }, { status: 400 });
 }

 const targetYear = parsed.getUTCFullYear();
 const targetMonth = parsed.getUTCMonth() + 1; // 1-based
 const targetDay = parsed.getUTCDate();

 // Scrape the specific day
 const browser = await puppeteer.launch({
  args: chromium.args,
  executablePath:
   process.env.NODE_ENV === "development"
    ? (process.env.CHROMIUM_EXECUTABLE_PATH ?? "/usr/bin/google-chrome-stable")
    : await chromium.executablePath(),
  headless: true,
 });
 let scrapedSongs: { name: string; link: string; suggestedBy: string[] }[] = [];

 try {
  const page = await browser.newPage();
  await page.goto(ARCHIVE_URL, { waitUntil: "networkidle2" });

  // Navigate back to the target month
  const now = new Date();
  const monthsBack = (now.getFullYear() - targetYear) * 12 + (now.getMonth() + 1 - targetMonth);

  for (let i = 0; i < monthsBack; i++) {
   await page.click(".prev-month");
   await page.waitForNetworkIdle({ idleTime: 500 });
  }

  // Find and click the target day button
  const button = await page.$(
   `.songs-played[data-day="${targetDay}"][data-mon="${targetMonth}"][data-yr="${targetYear}"]`
  );

  if (!button) {
   return NextResponse.json({ error: "No stream found for that date" }, { status: 404 });
  }

  await button.click();
  await page.waitForSelector(".song-list");

  scrapedSongs = await page.$$eval(".song-list li.song", (items) =>
   items.map((item) => ({
    name: item.querySelector(".song-title")?.textContent?.trim() ?? "",
    link: item.querySelector(".song-link a")?.getAttribute("href") ?? "",
    suggestedBy: Array.from(item.querySelectorAll(".requested-by"))
     .map((el) => el.textContent?.trim() ?? "")
     .filter(Boolean),
   }))
  );
 } finally {
  await browser.close();
 }

 if (scrapedSongs.length === 0) {
  return NextResponse.json({ updated: 0, added: 0 });
 }

 // Merge duplicate entries from the scrape (same name+link)
 const merged = new Map<string, { name: string; link: string; suggestedBy: string[] }>();
 for (const s of scrapedSongs) {
  if (!s.name) continue;
  const key = `${s.name}__${s.link}`;
  if (merged.has(key)) {
   merged.get(key)!.suggestedBy.push(...s.suggestedBy);
  } else {
   merged.set(key, { ...s });
  }
 }

 await connectDB();

 const datePlayed = new Date(Date.UTC(targetYear, targetMonth - 1, targetDay));
 const dayEnd = new Date(Date.UTC(targetYear, targetMonth - 1, targetDay + 1));

 let updated = 0;
 let added = 0;

 for (const song of merged.values()) {
  // Match by link first (most reliable), then fall back to name
  const existing = await Suggestion.findOne({
   datePlayed: { $gte: datePlayed, $lt: dayEnd },
   $or: [
    ...(song.link ? [{ link: song.link }] : []),
    { name: { $regex: `^${song.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" } },
   ],
  });

  if (existing) {
   await existing.updateOne({
    $set: {
     name: song.name,
     link: song.link,
     suggestedBy: song.suggestedBy,
    },
   });
   updated++;
  } else {
   await Suggestion.create({ ...song, datePlayed });
   added++;
  }
 }

 return NextResponse.json({ updated, added });
}
