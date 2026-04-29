"use client";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import TwitchIcon from "./icons/TwitchIcon";
import YouTubeIcon from "./icons/YouTubeIcon";

export default function LoginButtons() {
 const consent = useCookieConsent();
 const t = useTranslations("CookieConsent");
 const declined = consent === "declined";

 return (
  <Tooltip title={declined ? t("disabledTooltip") : ""} placement="top">
   <Stack direction="column" gap={1}>
    <Button
     variant="contained"
     fullWidth
     startIcon={<TwitchIcon />}
     sx={{ paddingX: 1, paddingY: "0.5rem" }}
     onClick={() => signIn("twitch")}
     disabled={declined}
    >
     login with Twitch
    </Button>
    <Button
     variant="contained"
     fullWidth
     startIcon={<YouTubeIcon />}
     sx={{ paddingX: 1, paddingY: "0.5rem" }}
     onClick={() => signIn("google")}
     disabled={declined}
    >
     login with YouTube
    </Button>
   </Stack>
  </Tooltip>
 );
}
