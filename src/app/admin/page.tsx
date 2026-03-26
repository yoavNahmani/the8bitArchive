"use client";

import React from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminPage() {
  const isAdmin = useAuthStore((s) => s.isAdmin);
  console.log(isAdmin)
  const router = useRouter();

  const [status, setStatus] = React.useState<"idle" | "running" | "done" | "error">("idle");
  const [lastScrapedDate, setLastScrapedDate] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!isAdmin) router.replace("/");
  }, [isAdmin, router]);

  const handleManualScrape = async () => {
    setStatus("running");
    try {
      const res = await fetch("/api/scrape", { method: "POST" });
      const data = await res.json();
      setLastScrapedDate(data.latestDateSeen ?? null);
      setStatus("done");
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
            The archive is automatically checked every 24 hours. Use the button below to trigger a
            manual scrape from the most recent date in the database.
          </Typography>

          <Button
            variant="contained"
            onClick={handleManualScrape}
            disabled={status === "running"}
          >
            {status === "running" ? "Scraping…" : "Run scrape now"}
          </Button>

          {status === "done" && (
            <Typography variant="body2" color="success.main">
              Done.{" "}
              {lastScrapedDate
                ? `Latest date scraped: ${new Date(lastScrapedDate).toLocaleDateString()}`
                : "No new entries found."}
            </Typography>
          )}

          {status === "error" && (
            <Typography variant="body2" color="error">
              Scrape failed. Check server logs.
            </Typography>
          )}
        </Stack>
      </Stack>
    </Container>
  );
}
