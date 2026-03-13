import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Song from "@/models/Song";

export async function GET() {
  await connectDB();

  const [topSongs, topUsers, topDates] = await Promise.all([
    // Most frequently played songs
    Song.aggregate([
      {
        $group: { _id: "$name", count: { $sum: 1 }, link: { $first: "$link" } },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { _id: 0, name: "$_id", count: 1, link: 1 } },
    ]),

    // Most frequent suggesters
    Song.aggregate([
      { $match: { suggestedBy: { $not: { $size: 0 } } } },
      { $unwind: "$suggestedBy" },
      { $match: { suggestedBy: { $nin: [null, ""] } } },
      { $group: { _id: "$suggestedBy", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { _id: 0, user: "$_id", count: 1 } },
    ]),

    // Dates with the most songs played
    Song.aggregate([
      { $group: { _id: "$datePlayed", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { _id: 0, date: "$_id", count: 1 } },
    ]),
  ]);

  return NextResponse.json({ topSongs, topUsers, topDates });
}
