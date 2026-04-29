"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import SocialLinks from "./SocialLinks";
import LikeButton from "./LikeButton";
import LanguageSelect from "./LanguageSelect";
import TicketForm from "./TicketForm";
import { useTranslations } from "next-intl";

function FooterSection({ title, children }: { title: string; children: React.ReactNode }) {
 return (
  <Stack flex={1} alignItems="center" padding={2} width="100%" spacing={1.5}>
   <Typography variant="subtitle1" fontWeight={700} color="white">
    {title}
   </Typography>
   <Divider flexItem sx={{ borderColor: "rgba(255,255,255,0.2)" }} />
   {children}
  </Stack>
 );
}

export default function Footer() {
 const text = useTranslations("Footer");

 return (
  <Stack sx={{ color: "white" }}>
   <Box>
    <Stack direction={{ xs: "column", sm: "row" }} spacing={4} justifyContent="space-between" alignItems="flex-start">
     <FooterSection title={text("about")}>
      <Stack direction="row" width="100%" gap={2} justifyContent="space-evenly">
       <Button variant="outlined" fullWidth component={NextLink} href="/credits" sx={{ color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
        {text("creditsButton")}
       </Button>
       <LanguageSelect />
      </Stack>
      <TicketForm />
     </FooterSection>

     <FooterSection title={text("community")}>
      <SocialLinks />
     </FooterSection>

     <FooterSection title={text("rateTheSite")}>
      <Typography variant="body2" textAlign="center" color="grey.400">
       {text("rateText")}
      </Typography>
      <LikeButton />
     </FooterSection>
    </Stack>
   </Box>
  </Stack>
 );
}
