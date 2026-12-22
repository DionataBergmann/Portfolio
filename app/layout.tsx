import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { CookiePopup } from "@/components/cookie-popup";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LanguageProvider } from "@/components/language-provider";
import en from "@/messages/en.json";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

export const metadata: Metadata = {
  metadataBase: new URL("https://dionatabergmann.com"),
  title: en.meta.title,
  description: en.meta.description,
  keywords: [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "NestJS",
    "GraphQL",
    "micro-frontends",
    "Frontend Engineer",
    "Mobile Engineer",
    "Dionatã Bergmann",
  ],
  authors: [{ name: "Dionatã Bergmann" }],
  openGraph: {
    type: "website",
    title: en.meta.title,
    description: en.meta.description,
    images: ["/personalPicture2.png"],
  },
  twitter: { card: "summary_large_image", images: ["/personalPicture2.png"] },
};

export const viewport: Viewport = {
  themeColor: "#05131e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="font-sans">
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
          <CookiePopup />
        </LanguageProvider>
        <Analytics />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="gtag" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
