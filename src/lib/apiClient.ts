import { Suggestion } from "@/models/Suggestion";

export interface PlayEntry {
 datePlayed: string;
 suggestedBy: string[];
}

export interface SongsResult {
 songs: Suggestion[];
 total: number;
 lastScrapedDate: string | null;
}

export const apiClient = {
 getSongs: async (params: { query: string; mode: string; page: number; limit: number }): Promise<SongsResult> => {
  const searchParams = new URLSearchParams({
   query: params.query,
   mode: params.mode,
   page: String(params.page),
   limit: String(params.limit),
  });
  const res = await fetch(`/api/data?${searchParams}`);
  const data = await res.json();
  return {
   songs: (data.songs ?? []).map((s: Suggestion & { _id: string }) => ({
    id: s._id,
    name: s.name,
    link: s.link ?? "",
    datePlayed: s.datePlayed,
    suggestedBy: s.suggestedBy ?? [],
    availableHighlight: s.availableHighlight ?? false,
    coverLink: s.coverLink ?? "",
   })),
   total: data.total ?? 0,
   lastScrapedDate: data.lastScrapedDate ?? null,
  };
 },

 getSongEntries: async (name: string): Promise<PlayEntry[]> => {
  const res = await fetch(`/api/songs/${encodeURIComponent(name)}`);
  const data = await res.json();
  return data.entries ?? [];
 },

 getLikes: async (): Promise<number> => {
  const res = await fetch("/api/likes");
  const data = await res.json();
  return data.count;
 },

 incrementLikes: async (): Promise<number> => {
  const res = await fetch("/api/likes", { method: "POST" });
  const data = await res.json();
  return data.count;
 },
};
