import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SocialLinks from "./SocialLinks";
import LikeButton from "./LikeButton";

function FooterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Stack flex={1} alignItems="center" paddingX={2} width="100%" spacing={1.5}>
      <Typography variant="subtitle1" fontWeight={700} color="white">
        {title}
      </Typography>
      <Divider flexItem sx={{ borderColor: "rgba(255,255,255,0.2)" }} />
      {children}
    </Stack>
  );
}

export default function Footer() {
  return (
    <Stack sx={{ color: "white" }}>
      <Box paddingY={2}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={4}
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <FooterSection title="About">
            <Typography variant="body2" textAlign="center" color="grey.400">
              Website coding by BANJO <br />
              This is a fan-made website and has nothing to do with the original
              website.
              <br />
              To be honest, I had a very challenging few days emotionally.
              <br />
              I'm glad I have built this website in a way to cope.
              <br />
            </Typography>
          </FooterSection>

          <FooterSection title="Community">
            <SocialLinks />
          </FooterSection>

          <FooterSection title="Rate the Site">
            <Typography variant="body2" textAlign="center" color="grey.400">
              Enjoying the archive?
            </Typography>
            <Typography variant="body2" textAlign="center" color="grey.400">
              Please consider pressing the heart button to let BANJO know <br />
              that he did a good job on this website 🥲
            </Typography>
            <LikeButton />
          </FooterSection>
        </Stack>
      </Box>
    </Stack>
  );
}
