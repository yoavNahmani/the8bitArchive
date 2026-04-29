"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Slide from "@mui/material/Slide";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const STORAGE_KEY = "cookie-consent";

export default function CookieConsentBanner() {
 const t = useTranslations("CookieConsent");
 const [visible, setVisible] = useState(false);

 useEffect(() => {
  if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
 }, []);

 const handleAccept = () => { localStorage.setItem(STORAGE_KEY, "accepted"); setVisible(false); };
 const handleDecline = () => { localStorage.setItem(STORAGE_KEY, "declined"); setVisible(false); };

 return (
  <Slide in={visible} direction="up" unmountOnExit>
   <Box
    sx={{
     position: "fixed",
     bottom: 0,
     left: 0,
     right: 0,
     zIndex: 1400,
     bgcolor: "#2b2d2f",
     borderTop: "1px solid rgba(255,255,255,0.1)",
     px: 3,
     py: 1.5,
    }}
   >
    <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" justifyContent="space-between" spacing={2}>
     <Typography variant="body2" color="grey.300">
      {t("message")}
     </Typography>
     <Stack direction="row" spacing={1} flexShrink={0}>
      <Button
       size="small"
       onClick={handleDecline}
       sx={{ color: "grey.500", borderColor: "rgba(255,255,255,0.15)", "&:hover": { borderColor: "rgba(255,255,255,0.3)" } }}
       variant="outlined"
      >
       {t("decline")}
      </Button>
      <Button
       size="small"
       onClick={handleAccept}
       variant="outlined"
       sx={{ color: "white", borderColor: "rgba(255,255,255,0.4)", "&:hover": { borderColor: "white" } }}
      >
       {t("accept")}
      </Button>
     </Stack>
    </Stack>
   </Box>
  </Slide>
 );
}
