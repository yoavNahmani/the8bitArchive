"use client";

import React from "react";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminPage() {
 const isAdmin = useAuthStore((s) => s.isAdmin);
 console.log(isAdmin);
 const router = useRouter();

 const [syncDate, setSyncDate] = React.useState("");
 const [syncStatus, setSyncStatus] = React.useState<"idle" | "running" | "done" | "error">("idle");
 const [syncResult, setSyncResult] = React.useState<{ updated: number; added: number } | null>(null);

 const handleSync = async () => {
  if (!syncDate) return;
  setSyncStatus("running");
  setSyncResult(null);
  try {
   const res = await fetch("/api/admin/sync-date", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date: syncDate }),
   });
   const data = await res.json();
   if (res.ok) {
    setSyncResult({ updated: data.updated, added: data.added });
    setSyncStatus("done");
   } else {
    setSyncStatus("error");
   }
  } catch {
   setSyncStatus("error");
  }
 };

 const [status, setStatus] = React.useState<"idle" | "running" | "done" | "error">("idle");
 const [lastScrapedDate, setLastScrapedDate] = React.useState<string | null>(null);
 const [lastRunAt, setLastRunAt] = React.useState<string | null>(null);
 const [newlyScrapedDate, setNewlyScrapedDate] = React.useState<string | null>(null);

 React.useEffect(() => {
  if (!isAdmin) router.replace("/");
 }, [isAdmin, router]);

 React.useEffect(() => {
  if (!isAdmin) return;
  fetch("/api/admin/scrape-state")
   .then((r) => r.json())
   .then((data) => {
    setLastScrapedDate(data.lastScrapedDate ?? null);
    setLastRunAt(data.lastRunAt ?? null);
   });
 }, [isAdmin]);

 const handleManualScrape = async () => {
  setStatus("running");
  try {
   const res = await fetch("/api/scrape", { method: "POST" });
   const data = await res.json();
   setNewlyScrapedDate(data.latestDateSeen ?? null);
   setStatus("done");
   // Refresh displayed state
   fetch("/api/admin/scrape-state")
    .then((r) => r.json())
    .then((data) => {
     setLastScrapedDate(data.lastScrapedDate ?? null);
     setLastRunAt(data.lastRunAt ?? null);
    });
  } catch {
   setStatus("error");
  }
 };

 if (!isAdmin) return null;

 return (
  <Container maxWidth="sm" sx={{ mt: 8 }}>
   <Stack gap={3}>
    <Typography variant="h4">Admin</Typography>

    <Button variant="outlined" component={Link} href="/admin/add-song">
     Add Song
    </Button>

    <Stack gap={1}>
     <Typography variant="body1">
      The archive is automatically checked every 24 hours. Use the button below to trigger a manual scrape from the most
      recent date in the database.
     </Typography>

     {lastRunAt && (
      <Typography variant="body2" color="text.secondary">
       Last cron run: {new Date(lastRunAt).toLocaleString()}
      </Typography>
     )}
     {lastScrapedDate && (
      <Typography variant="body2" color="text.secondary">
       Last stream scraped: {new Date(lastScrapedDate).toLocaleDateString(undefined, { timeZone: "UTC" })}
      </Typography>
     )}

     <Button variant="contained" onClick={handleManualScrape} disabled={status === "running"}>
      {status === "running" ? "Scraping…" : "Run scrape now"}
     </Button>

     {status === "done" && (
      <Typography variant="body2" color="success.main">
       Done.{" "}
       {newlyScrapedDate
        ? `Latest date scraped: ${new Date(newlyScrapedDate).toLocaleDateString(undefined, { timeZone: "UTC" })}`
        : "No new entries found."}
      </Typography>
     )}

     {status === "error" && (
      <Typography variant="body2" color="error">
       Scrape failed. Check server logs.
      </Typography>
     )}
    </Stack>

    <Divider />

    <Stack gap={1}>
     <Typography variant="h6">Sync a Stream Day</Typography>
     <Typography variant="body2" color="text.secondary">
      Scrapes a specific date and syncs existing entries — updates names and suggestedBy where needed, adds missing
      songs, never deletes.
     </Typography>
     <TextField
      type="date"
      size="small"
      value={syncDate}
      onChange={(e) => {
       setSyncDate(e.target.value);
       setSyncStatus("idle");
       setSyncResult(null);
      }}
      slotProps={{ inputLabel: { shrink: true } }}
      label="Stream date"
     />
     <Stack direction="row" alignItems="center" gap={1}>
      <Button variant="contained" size="small" onClick={handleSync} disabled={!syncDate || syncStatus === "running"}>
       {syncStatus === "running" ? "Syncing…" : "Sync"}
      </Button>
      {syncStatus === "done" && syncResult && (
       <Typography variant="body2" color="success.main">
        Done — {syncResult.updated} updated, {syncResult.added} added.
       </Typography>
      )}
      {syncStatus === "error" && (
       <Typography variant="body2" color="error">
        Sync failed. Check server logs.
       </Typography>
      )}
     </Stack>
    </Stack>
   </Stack>
  </Container>
 );
}
