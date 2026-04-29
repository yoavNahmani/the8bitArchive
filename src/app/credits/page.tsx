import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TextBlock from "@/components/TextBlock";
import DiscordIcon from "@/components/icons/DiscordIcon";
import { getTranslations } from "next-intl/server";

export default async function CreditsPage() {
 const t = await getTranslations("Credits");
 const p = await getTranslations("Privacy");

 return (
  <Stack bgcolor="#373a3c" direction="column" minHeight="100vh">
   <Header />
   <Stack flex={1} bgcolor="background.paper">
    <Container maxWidth="md" sx={{ paddingY: 8 }}>
     <Stack spacing={4}>

      {/* Credits */}
      <Typography variant="h3" textAlign="center" fontWeight={700}>
       {t("title")}
      </Typography>

      <Typography variant="body1" textAlign="center" color="text.secondary">
       {t("intro")}
      </Typography>

      <Divider />

      <TextBlock title={t("banjoRole")} titleVariant="h5" titleAlign="center" spacing={2}>
       <Stack alignItems="center" spacing={0.5}>
        <Typography variant="body2" color="text.secondary" textAlign="center">{t("banjoDesc")}</Typography>
        <Stack direction="row" gap={1} justifyContent="center">
         <DiscordIcon sx={{ fontSize: 16, color: "#5865F2" }} />
         <Typography variant="caption" color="grey.300" fontWeight={600}>
          banjo_kazooie1
         </Typography>
        </Stack>
       </Stack>
      </TextBlock>

      <Divider />

      <TextBlock title={t("thanksTitle")} titleVariant="h5" spacing={2}>
       <Typography variant="body2" color="text.secondary">{t("fabzolute")}</Typography>
       <Typography variant="body2" color="text.secondary">{t("wendy")}</Typography>
      </TextBlock>

      <Divider />

      {/* Privacy Policy */}
      <Stack spacing={3}>
       <TextBlock title={p("title")} titleVariant="h4" subtitle={p("lastUpdated")} />

       <TextBlock title={p("overviewTitle")} body={p("overviewText")} />

       <TextBlock title={p("cookiesTitle")} body={p("cookiesText")}>
        <List dense disablePadding sx={{ pl: 2 }}>
         {(["cookieLocale", "cookieConsent", "cookieSession"] as const).map((key) => (
          <ListItem key={key} sx={{ display: "list-item", listStyleType: "disc", pl: 0, py: 0.25 }}>
           <Typography variant="body2" color="text.secondary">{p(key)}</Typography>
          </ListItem>
         ))}
        </List>
       </TextBlock>

       <TextBlock title={p("dataTitle")} body={p("dataText")} />

       <TextBlock title={p("archiveTitle")} body={p("archiveText")} />

       <TextBlock title={p("noTrackingTitle")} body={p("noTrackingText")} />

       <TextBlock title={p("contactTitle")} body={p("contactText")}>
        <Stack direction="row" alignItems="center" spacing={0.75}>
         <DiscordIcon sx={{ fontSize: 16, color: "#5865F2" }} />
         <Typography variant="body2" fontWeight={600}>banjo_kazooie1</Typography>
        </Stack>
       </TextBlock>
      </Stack>

     </Stack>
    </Container>
   </Stack>
   <Footer />
  </Stack>
 );
}
