export const dynamic = "force-dynamic";

import Stack from "@mui/material/Stack";
import Header from "@/components/Header";
import PageContext from "@/components/PageContext";
import Footer from "@/components/Footer";
import CoverListClient from "@/components/CoverListClient";
import { getTranslations } from "next-intl/server";

export default async function Home() {
 const t = await getTranslations("HomePage");

 return (
  <Stack bgcolor="#373a3c" direction="column">
   <Header />
   <PageContext title={t("title")} text={t("description")} />
   <Stack bgcolor="background.paper">
    <CoverListClient />
   </Stack>
   <Footer />
  </Stack>
 );
}
