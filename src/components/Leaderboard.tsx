import { getLeaderboard } from "@/lib/queries";
import LeaderboardClient from "./LeaderboardClient";

export default async function Leaderboard() {
  const data = await getLeaderboard();
  return <LeaderboardClient data={data} />;
}
