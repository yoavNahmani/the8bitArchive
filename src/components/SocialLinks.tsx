"use client";

import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import TwitchIcon from "./icons/TwitchIcon";
import DiscordIcon from "./icons/DiscordIcon";
import YouTubeIcon from "./icons/YouTubeIcon";

const LINKS = [
  {
    href: "https://www.twitch.tv/the8bitdrummer",
    icon: TwitchIcon,
    label: "Twitch",
  },
  {
    href: "https://discord.gg/the8bitdrummer",
    icon: DiscordIcon,
    label: "Discord",
  },
  {
    href: "https://www.youtube.com/@The8BitDrummer",
    icon: YouTubeIcon,
    label: "YouTube",
  },
] as const;

const SocialLinks = () => {
  return (
    <Stack direction="row" marginX="auto" paddingX={2} gap={2}>
      {LINKS.map(({ href, icon: Icon, label }) => (
        <IconButton key={label} component={Link} href={href} aria-label={label}>
          <Icon sx={{ fontSize: 36, color: "white" }} />
        </IconButton>
      ))}
    </Stack>
  );
};

export default SocialLinks;
