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
    text="this website is still in beta, what you can currently see here is
              2 things. you have the list for every song Suggestion ever made
              inside of one search bar. and also, a list containing the top most
              suggested songs throughout the history of the channel"
   />
   <Stack bgcolor="background.paper">
    <CoverListClient />
   </Stack>
   <Footer />
  </Stack>
 );
}
