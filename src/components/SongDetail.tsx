"use client";

import React from "react";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";
import { apiClient, type PlayEntry } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";
import { Suggestion } from "@/models/Suggestion";
import { saveHighlight, renameSong, type ActionStatus } from "@/lib/adminActions";
import { getEmbedUrl } from "@/lib/youtube";

interface SongDetailProps {
 song: Suggestion;
 onClose: () => void;
 onRefresh?: () => void;
}

export default function SongDetail({ song, onClose, onRefresh }: SongDetailProps) {
 const isAdmin = useAuthStore((s) => s.isAdmin);
 const componentText = useTranslations("SongDetail");
 const [entries, setEntries] = React.useState<PlayEntry[]>([]);
 const [loading, setLoading] = React.useState(true);
 const [highlightInput, setHighlightInput] = React.useState(song.coverLink ?? "");
 const [saveStatus, setSaveStatus] = React.useState<ActionStatus>("idle");
 const [nameInput, setNameInput] = React.useState(song.name);
 const [renameStatus, setRenameStatus] = React.useState<ActionStatus>("idle");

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

 const handleSaveHighlight = () => saveHighlight(song.id, highlightInput, setSaveStatus, onRefresh);

 const handleRename = () => {
  if (!nameInput.trim() || nameInput.trim() === song.name) return;
  renameSong(song.id, nameInput.trim(), setRenameStatus, onRefresh);
 };

 const originalEmbedUrl = getEmbedUrl(song.link);
 const coverEmbedUrl = getEmbedUrl(highlightInput);

 return (
  <Stack flex={1} overflow="auto" borderLeft="1px solid" borderColor="divider">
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
    <Paper elevation={2} sx={{ bgcolor: "grey.300", px: 2, py: 1.5, borderRadius: 2 }}>
     {loading ? (
      <Typography variant="body2" color="text.secondary">
       {componentText("loading")}
      </Typography>
     ) : (
      <>
       <Typography variant="subtitle2" color="text.primary" gutterBottom fontWeight={700}>
        {componentText("playedCount", { count: entries.length })}
       </Typography>
       <Stack spacing={1}>
        {entries.map((e, i) => (
         <Typography key={i} variant="body2">
          {e.suggestedBy.length > 0
           ? componentText("suggestedBy", {
              names: e.suggestedBy.join(", "),
              date: new Date(e.datePlayed).toLocaleDateString(undefined, { timeZone: "UTC" }),
             })
           : componentText("playedAt", {
              date: new Date(e.datePlayed).toLocaleDateString(undefined, { timeZone: "UTC" }),
             })}
         </Typography>
        ))}
       </Stack>
      </>
     )}
    </Paper>
   </Stack>

   {isAdmin && (
    <Stack px={8} pb={3} gap={1}>
     <Typography variant="h6" fontWeight={600}>{componentText("renameSong")}</Typography>
     <TextField
      size="small"
      label={componentText("songNameLabel")}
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
       {renameStatus === "saving" ? componentText("saving") : componentText("rename")}
      </Button>
      {renameStatus === "saved" && <Typography variant="body2" color="success.main">{componentText("renamed")}</Typography>}
      {renameStatus === "error" && <Typography variant="body2" color="error">{componentText("renameFailed")}</Typography>}
     </Stack>
    </Stack>
   )}

   {isAdmin && (
    <Stack px={8} pb={3} gap={1}>
     <Typography variant="h6" fontWeight={600}>{componentText("setHighlight")}</Typography>
     <TextField
      size="small"
      label={componentText("youtubeLabel")}
      value={highlightInput}
      onChange={(e) => { setHighlightInput(e.target.value); setSaveStatus("idle"); }}
      fullWidth
     />
     <Stack direction="row" alignItems="center" gap={1}>
      <Button variant="contained" size="small" onClick={handleSaveHighlight} disabled={saveStatus === "saving"}>
       {saveStatus === "saving" ? componentText("saving") : componentText("save")}
      </Button>
      {saveStatus === "saved" && <Typography variant="body2" color="success.main">{componentText("saved")}</Typography>}
      {saveStatus === "error" && <Typography variant="body2" color="error">{componentText("saveFailed")}</Typography>}
     </Stack>
    </Stack>
   )}

   {coverEmbedUrl && (
    <Stack px={8} pb={3}>
     <Typography variant="h6" marginBottom={1} fontWeight={600}>{componentText("cover")}</Typography>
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
