import Stack from "@mui/material/Stack";
import { Box } from "@mui/material";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";

export default function Header() {
  return (
    <Box
      sx={{
        width: "100%",
        height: 400,
        backgroundImage: "url('/header.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Stack
        flexDirection="column"
        justifyItems="center"
        alignItems="center"
        paddingX={16}
        paddingY={6}
      >
        <SocialLinks />
        <Logo />
      </Stack>
    </Box>
  );
}
