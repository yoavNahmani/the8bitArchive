import { Box, Container, Stack } from "@mui/material";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import NavBar from "./NavBar";

export default function Header() {
 return (
  <Box
   sx={{
    width: "100%",
    backgroundImage: "url('/header.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
   }}
  >
   <Stack flexDirection="column" alignItems="center" paddingX={{ xs: 2, sm: 16 }} paddingY={6} spacing={2}>
    <Container disableGutters>
     <Stack direction="row" justifyContent="space-between" alignItems="center">
      <SocialLinks />
      <NavBar />
     </Stack>
    </Container>
    <Logo />
   </Stack>
  </Box>
 );
}
