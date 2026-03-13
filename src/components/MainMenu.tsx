import Stack from "@mui/material/Stack";
import MainMenuTabs from "./MainMenuTabs";
import CoverListClient from "./CoverListClient";
import Leaderboard from "./Leaderboard";

export default function MainMenu() {
  return (
    <Stack bgcolor="background.paper">
      <MainMenuTabs
        tabs={[
          { label: "Search a cover", panel: <CoverListClient /> },
          { label: "Suggestion leaderboard", panel: <Leaderboard /> },
        ]}
      />
    </Stack>
  );
}
