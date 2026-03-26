"use client";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { signIn } from "next-auth/react";
import TwitchIcon from "./icons/TwitchIcon";
import YouTubeIcon from "./icons/YouTubeIcon";

export default function LoginButtons() {
  return (
    <Stack direction="column" gap={1}>
      <Button
        variant="contained"
        fullWidth
        startIcon={<TwitchIcon />}
        sx={{ paddingX: 1, paddingY: "0.5rem" }}
        onClick={() => signIn("twitch")}
      >
        login with Twitch
      </Button>
      <Button
        variant="contained"
        fullWidth
        startIcon={<YouTubeIcon />}
        sx={{ paddingX: 1, paddingY: "0.5rem" }}
        onClick={() => signIn("google")}
      >
        login with YouTube
      </Button>
    </Stack>
  );
}
