import { connectDB } from "@/lib/db";
import Song from "@/models/Song";
import ScrapeState from "@/models/ScrapeState";
import SiteLike from "@/models/SiteLike";
import { normalizeYoutubeLink } from "@/lib/normalizeYoutubeLink";

export async function getSongs(query: string, mode: string, page: number, limit: number) {
 await connectDB();

 let filter: Record<string, unknown> = {};
 if (query) {
  if (mode === "link") {
   filter = { link: normalizeYoutubeLink(query) };
  } else if (mode === "user") {
   filter = { suggestedBy: { $regex: query, $options: "i" } };
  } else {
   filter = { name: { $regex: query, $options: "i" } };
  }
 }

 const [songs, total, state] = await Promise.all([
  Song.find(filter)
   .sort({ datePlayed: -1 })
   .skip((page - 1) * limit)
   .limit(limit)
   .lean(),
  Song.countDocuments(filter),
  ScrapeState.findOne(),
 ]);

 return {
  songs,
  total,
  page,
  limit,
  lastScrapedDate: state?.lastScrapedDate ?? null,
 };
}

export async function getSongEntries(name: string) {
 await connectDB();
 const entries = await Song.find({ name }).sort({ datePlayed: -1 }).lean();
 return entries.map((e) => ({
  datePlayed: e.datePlayed.toISOString(),
  suggestedBy: e.suggestedBy ?? [],
 }));
}

export async function getLeaderboard() {
 await connectDB();

 const [topSongs, topUsers, topDates] = await Promise.all([
  Song.aggregate([
   {
    $group: { _id: "$name", count: { $sum: 1 }, link: { $first: "$link" } },
   },
   { $sort: { count: -1 } },
   { $limit: 10 },
   { $project: { _id: 0, name: "$_id", count: 1, link: 1 } },
  ]),
  Song.aggregate([
   { $match: { suggestedBy: { $not: { $size: 0 } } } },
   { $unwind: "$suggestedBy" },
   { $match: { suggestedBy: { $nin: [null, ""] } } },
   { $group: { _id: "$suggestedBy", count: { $sum: 1 } } },
   { $sort: { count: -1 } },
   { $limit: 10 },
   { $project: { _id: 0, user: "$_id", count: 1 } },
  ]),
  Song.aggregate([
   { $group: { _id: "$datePlayed", count: { $sum: 1 } } },
   { $sort: { count: -1 } },
   { $limit: 10 },
   { $project: { _id: 0, date: "$_id", count: 1 } },
  ]),
 ]);

 return { topSongs, topUsers, topDates };
}

export async function getLikes() {
 await connectDB();
 const doc = await SiteLike.findOne();
 return doc?.count ?? 0;
}

export async function incrementLikes() {
 await connectDB();
 const doc = await SiteLike.findOneAndUpdate({}, { $inc: { count: 1 } }, { upsert: true, returnDocument: "after" });
 return doc.count;
}
