import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { dictionaries, DEFAULT_LOCALE } from "@/i18n/dictionary";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { themeInitScript } from "@/theme/theme";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const defaultMeta = dictionaries[DEFAULT_LOCALE].meta;

export const metadata: Metadata = {
  title: defaultMeta.title,
  description: defaultMeta.description,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: defaultMeta.title,
    description: defaultMeta.description,
    siteName: SITE_NAME,
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultMeta.title,
    description: defaultMeta.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={`${inter.variable} ${jakarta.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-text">
        <LocaleProvider>{children}</LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
