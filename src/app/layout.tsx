import type { Metadata } from "next";
import ThemeRegistry from "@/theme/ThemeRegistry";
import AuthProvider from "@/components/AuthProvider";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import CookieConsentBanner from "@/components/CookieConsentBanner";

export const metadata: Metadata = {
 title: "the8bitArchive",
 description: "The8BitDrummer fan project",
};

export default async function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 const locale = await getLocale();
 const messages = await getMessages();

 return (
  <html lang={locale}>
   <body>
    <AuthProvider>
     <NextIntlClientProvider messages={messages}>
      <ThemeRegistry>{children}</ThemeRegistry>
      <CookieConsentBanner />
     </NextIntlClientProvider>
    </AuthProvider>
   </body>
  </html>
 );
}
