import type { Metadata } from "next";
import ThemeRegistry from "@/theme/ThemeRegistry";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "the8bitArchive",
  description: "The8BitDrummer fan project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ThemeRegistry>{children}</ThemeRegistry>
        </AuthProvider>
      </body>
    </html>
  );
}
