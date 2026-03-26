"use client";

import React from "react";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import type { SongItem } from "./CoverListClient";
import { apiClient, type PlayEntry } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";

interface SongDetailProps {
  song: SongItem;
  onClose: () => void;
  onRefresh?: () => void;
}

function parseYoutubeTime(t: string): number {
  const seconds = parseInt(t.replace(/s$/, ""), 10);
  return isNaN(seconds) ? 0 : seconds;
}

const getEmbedUrl = (link: string) => {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (
      (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") &&
      url.pathname.startsWith("/embed/")
    ) {
      return link;
    }
    let videoId: string | null = null;
    if (url.hostname === "youtu.be") {
      videoId = url.pathname.slice(1);
    } else if (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") {
      videoId = url.searchParams.get("v");
    }
    if (!videoId) return null;
    const t = url.searchParams.get("t");
    const start = t ? parseYoutubeTime(t) : 0;
    const base = `https://www.youtube.com/embed/${videoId}`;
    return start > 0 ? `${base}?start=${start}` : base;
  } catch {}
  return null;
};

export default function SongDetail({ song, onClose, onRefresh }: SongDetailProps) {
  const isAdmin = useAuthStore((s) => s.isAdmin);
  const [entries, setEntries] = React.useState<PlayEntry[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [highlightInput, setHighlightInput] = React.useState(song.coverLink ?? "");
  const [saveStatus, setSaveStatus] = React.useState<"idle" | "saving" | "saved" | "error">("idle");
  const [nameInput, setNameInput] = React.useState(song.name);
  const [renameStatus, setRenameStatus] = React.useState<"idle" | "saving" | "saved" | "error">("idle");

  React.useEffect(() => {
    setLoading(true);
    apiClient.getSongEntries(song.name).then((entries) => {
      setEntries(entries);
      setLoading(false);
    });
  }, [song.name]);

  React.useEffect(() => {
    setHighlightInput(song.coverLink ?? "");
    setSaveStatus("idle");
    setNameInput(song.name);
    setRenameStatus("idle");
  }, [song.id]);

  const handleSaveHighlight = async () => {
    setSaveStatus("saving");
    try {
      const res = await fetch("/api/admin/highlight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ songId: song.id, coverLink: highlightInput }),
      });
      if (res.ok) {
        setSaveStatus("saved");
        onRefresh?.();
      } else {
        setSaveStatus("error");
      }
    } catch {
      setSaveStatus("error");
    }
  };

  const handleRename = async () => {
    if (!nameInput.trim() || nameInput.trim() === song.name) return;
    setRenameStatus("saving");
    try {
      const res = await fetch("/api/admin/rename-song", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ songId: song.id, newName: nameInput.trim() }),
      });
      if (res.ok) {
        setRenameStatus("saved");
        onRefresh?.();
      } else {
        setRenameStatus("error");
      }
    } catch {
      setRenameStatus("error");
    }
  };

  const originalEmbedUrl = getEmbedUrl(song.link);
  const coverEmbedUrl = getEmbedUrl(highlightInput);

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

      {isAdmin && (
        <Stack px={8} pb={3} gap={1}>
          <Typography variant="h6" fontWeight={600}>
            Rename Song
          </Typography>
          <TextField
            size="small"
            label="Song name"
            value={nameInput}
            onChange={(e) => { setNameInput(e.target.value); setRenameStatus("idle"); }}
            fullWidth
          />
          <Stack direction="row" alignItems="center" gap={1}>
            <Button
              variant="contained"
              size="small"
              onClick={handleRename}
              disabled={renameStatus === "saving" || !nameInput.trim() || nameInput.trim() === song.name}
            >
              {renameStatus === "saving" ? "Saving…" : "Rename"}
            </Button>
            {renameStatus === "saved" && (
              <Typography variant="body2" color="success.main">Renamed.</Typography>
            )}
            {renameStatus === "error" && (
              <Typography variant="body2" color="error">Failed to rename.</Typography>
            )}
          </Stack>
        </Stack>
      )}

      {isAdmin && (
        <Stack px={8} pb={3} gap={1}>
          <Typography variant="h6" fontWeight={600}>
            Set Highlight
          </Typography>
          <TextField
            size="small"
            label="YouTube link (regular or embed)"
            value={highlightInput}
            onChange={(e) => { setHighlightInput(e.target.value); setSaveStatus("idle"); }}
            fullWidth
          />
          <Stack direction="row" alignItems="center" gap={1}>
            <Button
              variant="contained"
              size="small"
              onClick={handleSaveHighlight}
              disabled={saveStatus === "saving"}
            >
              {saveStatus === "saving" ? "Saving…" : "Save"}
            </Button>
            {saveStatus === "saved" && (
              <Typography variant="body2" color="success.main">Saved.</Typography>
            )}
            {saveStatus === "error" && (
              <Typography variant="body2" color="error">Failed to save.</Typography>
            )}
          </Stack>
        </Stack>
      )}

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
