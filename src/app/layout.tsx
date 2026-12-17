import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import BrowserShell from "@/components/BrowserShell";
import { themeScript } from "@/lib/theme";
import { site } from "@/content/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Patrick Lay",
    template: "%s · Patrick Lay",
  },
  description:
    "Patrick Lay is a full-stack developer in Toronto who builds software products, including health apps like Udah? and Napas.",
  openGraph: {
    siteName: "Patrick Lay",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The theme script sets data-theme before React hydrates, hence suppressHydrationWarning.
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <BrowserShell>{children}</BrowserShell>
      </body>
    </html>
  );
}
