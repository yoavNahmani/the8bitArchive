"use client";

import React from "react";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import type { SongItem } from "./CoverListClient";
import { apiClient, type PlayEntry } from "@/lib/apiClient";

interface SongDetailProps {
  song: SongItem;
  onClose: () => void;
}

const getEmbedUrl = (link: string) => {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (url.hostname === "youtu.be")
      return `https://www.youtube.com/embed${url.pathname}`;
    if (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") {
      const v = url.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
  } catch {}
  return null;
};

export default function SongDetail({ song, onClose }: SongDetailProps) {
  const [entries, setEntries] = React.useState<PlayEntry[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    apiClient.getSongEntries(song.name).then((entries) => {
      setEntries(entries);
      setLoading(false);
    });
  }, [song.name]);

  const originalEmbedUrl = getEmbedUrl(song.link);
  const coverEmbedUrl = getEmbedUrl(song.coverLink);

  return (
    <Stack
      flex={1}
      overflow="auto"
      borderLeft="1px solid"
      borderColor="divider"
    >
      <Stack direction="row" justifyContent="flex-end">
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Stack>

      {originalEmbedUrl && (
        <Stack px={8} mb={3}>
          <Typography variant="h6" marginBottom={1} fontWeight={600}>
            {song.name}
          </Typography>
          <iframe
            src={originalEmbedUrl}
            width="100%"
            height="360"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ border: "none", display: "block" }}
          />
        </Stack>
      )}

      <Stack px={8} pb={3}>
        <Paper
          elevation={2}
          sx={{ bgcolor: "grey.300", px: 2, py: 1.5, borderRadius: 2 }}
        >
          {loading ? (
            <Typography variant="body2" color="text.secondary">
              Loading...
            </Typography>
          ) : (
            <>
              <Typography
                variant="subtitle2"
                color="text.primary"
                gutterBottom
                fontWeight={700}
              >
                Played {entries.length} time{entries.length !== 1 ? "s" : ""}
              </Typography>
              <Stack spacing={1}>
                {entries.map((e, i) => (
                  <Typography key={i} variant="body2">
                    {e.suggestedBy.length > 0
                      ? `Suggested by ${e.suggestedBy.join(", ")} at the ${new Date(e.datePlayed).toLocaleDateString()} stream`
                      : `Played at the ${new Date(e.datePlayed).toLocaleDateString()} stream`}
                  </Typography>
                ))}
              </Stack>
            </>
          )}
        </Paper>
      </Stack>

      {coverEmbedUrl && (
        <Stack px={8} pb={3}>
          <Typography variant="h6" marginBottom={1} fontWeight={600}>
            Cover
          </Typography>
          <iframe
            src={coverEmbedUrl}
            width="100%"
            height="360"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ border: "none", display: "block" }}
          />
        </Stack>
      )}
    </Stack>
  );
}
