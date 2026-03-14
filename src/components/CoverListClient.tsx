"use client";

import React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import SearchBar, { SearchMode } from "./SearchBar";
import SongDetail from "./SongDetail";
import { apiClient } from "@/lib/apiClient";

export interface SongItem {
  id: string;
  name: string;
  link: string;
  datePlayed: string;
  suggestedBy: string[];
}

const PAGE_SIZE = 30;

export default function CoverListClient() {
  const [page, setPage] = React.useState(1);
  const [query, setQuery] = React.useState("");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");
  const [searchMode, setSearchMode] = React.useState<SearchMode>("name");
  const [selectedSong, setSelectedSong] = React.useState<SongItem | null>(null);
  const [songs, setSongs] = React.useState<SongItem[]>([]);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  React.useEffect(() => {
    setLoading(true);
    apiClient
      .getSongs({
        query: debouncedQuery,
        mode: searchMode,
        page,
        limit: PAGE_SIZE,
      })
      .then(({ songs, total }) => {
        setSongs(songs);
        setTotal(total);
        setLoading(false);
      });
  }, [debouncedQuery, searchMode, page]);

  const isMobile = useMediaQuery("(max-width:600px)");
  const pageCount = Math.ceil(total / PAGE_SIZE);

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleModeChange = (mode: SearchMode) => {
    setSearchMode(mode);
    setQuery("");
    setPage(1);
  };

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number,
  ) => {
    setPage(value);
  };

  return (
    <Stack spacing={2} p={2}>
      <SearchBar
        value={query}
        mode={searchMode}
        onChange={handleSearch}
        onModeChange={handleModeChange}
      />

      <Stack direction="row" alignItems="flex-start">
        {!isMobile && selectedSong && (
          <SongDetail
            song={selectedSong}
            onClose={() => setSelectedSong(null)}
          />
        )}

        <Stack flex={1} spacing={0} minWidth={0}>
          <Typography variant="caption" color="text.secondary" px={2} pb={1}>
            {loading ? "Loading…" : `${total} result${total !== 1 ? "s" : ""}`}
          </Typography>
          {!loading && songs.length === 0 ? (
            <Typography textAlign="center" width="100%" py={4}>
              No songs found.
            </Typography>
          ) : (
            <Stack sx={{ opacity: loading ? 0.5 : 1, transition: "opacity 0.2s" }}>
              {songs.map((song) => (
                <Stack key={song.id}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  paddingX={2}
                  paddingY={1}
                  onClick={() => setSelectedSong(selectedSong?.id === song.id ? null : song)}
                  sx={{
                    cursor: "pointer",
                    borderLeft: "3px solid transparent",
                    bgcolor:
                      selectedSong?.id === song.id
                        ? "action.selected"
                        : "transparent",
                    "&:hover": {
                      bgcolor: "action.hover",
                      borderLeftColor: "primary.main",
                    },
                  }}
                >
                  <Stack minWidth={0} direction="column">
                    <Typography
                      fontWeight={500}
                      sx={{ fontSize: { xs: "1.1rem", sm: "1rem" } }}
                    >
                      {song.name}
                    </Typography>
                    <Stack
                      direction="row"
                      alignItems="baseline"
                      gap={1.5}
                      minWidth={0}
                    >
                      {song.link && (
                        <Typography
                          component="a"
                          href={song.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="caption"
                          noWrap
                          onClick={(e) => e.stopPropagation()}
                        >
                          {song.link}
                        </Typography>
                      )}
                      {song.suggestedBy.length > 0 && (
                        <Typography
                          variant="caption"
                          sx={{ fontSize: "0.65rem" }}
                          noWrap
                        >
                          {song.suggestedBy.join(", ")}
                        </Typography>
                      )}
                    </Stack>
                  </Stack>
                  <Typography variant="body2" sx={{ flexShrink: 0, ml: 2 }}>
                    {new Date(song.datePlayed).toLocaleDateString()}
                  </Typography>
                </Stack>
                {isMobile && selectedSong?.id === song.id && (
                  <SongDetail
                    song={selectedSong}
                    onClose={() => setSelectedSong(null)}
                  />
                )}
                </Stack>
              ))}
            </Stack>
          )}

          {pageCount > 1 && (
            <Stack alignItems="center" pt={2}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={handlePageChange}
                color="primary"
                sx={{ backgroundColor: "#e0e0e0", borderRadius: 5 }}
              />
            </Stack>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
