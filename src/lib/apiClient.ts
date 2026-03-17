import axios from 'axios';
import type { SongItem } from '@/components/CoverListClient';

export interface PlayEntry {
  datePlayed: string;
  suggestedBy: string[];
}

export interface SongsResult {
  songs: SongItem[];
  total: number;
  lastScrapedDate: string | null;
}

export const apiClient = {
  getSongs: async (params: {
    query: string;
    mode: string;
    page: number;
    limit: number;
  }): Promise<SongsResult> => {
    const { data } = await axios.get('/api/data', { params });
    return {
      songs: (data.songs ?? []).map((s: SongItem & { _id: string }) => ({
        id: s._id,
        name: s.name,
        link: s.link ?? '',
        datePlayed: s.datePlayed,
        suggestedBy: s.suggestedBy ?? [],
        availableHighlight: s.availableHighlight ?? false,
        coverLink: s.coverLink ?? '',
      })),
      total: data.total ?? 0,
      lastScrapedDate: data.lastScrapedDate ?? null,
    };
  },

  getSongEntries: async (name: string): Promise<PlayEntry[]> => {
    const { data } = await axios.get(`/api/songs/${encodeURIComponent(name)}`);
    return data.entries ?? [];
  },

  getLikes: async (): Promise<number> => {
    const { data } = await axios.get('/api/likes');
    return data.count;
  },

  incrementLikes: async (): Promise<number> => {
    const { data } = await axios.post('/api/likes');
    return data.count;
  },
};
