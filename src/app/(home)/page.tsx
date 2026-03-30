export const dynamic = "force-dynamic";

import Stack from "@mui/material/Stack";
import Header from "@/components/Header";
import PageContext from "@/components/PageContext";
import Footer from "@/components/Footer";
import CoverListClient from "@/components/CoverListClient";

export default function Home() {
 return (
  <Stack bgcolor="#373a3c" direction="column">
   <Header />
   <PageContext
    title="Suggestion Master Search"
    text="Browse every song suggestion ever made on The8BitDrummer's streams. Use the search bar to find songs by name, or switch modes to search by YouTube link for an exact match. Log in with Twitch or YouTube to search your own suggestions. Click any entry to see its full play history and an embedded video. A red video icon next to a song means a stream highlight is available — click the entry to watch it."
   />
   <Stack bgcolor="background.paper">
    <CoverListClient />
   </Stack>
   <Footer />
  </Stack>
 );
}
