import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { CookiePopup } from "@/components/cookie-popup";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LanguageProvider } from "@/components/language-provider";
import { LOCALES, isLang } from "@/lib/locales";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";
import "../globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;
const MESSAGES = { en, pt };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = MESSAGES[lang];

  return {
    metadataBase: new URL("https://dionatabergmann.com"),
    title: meta.title,
    description: meta.description,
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
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", "pt-BR": "/pt", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      locale: lang === "pt" ? "pt_BR" : "en_US",
      title: meta.title,
      description: meta.description,
      images: ["/personalPicture2.png"],
    },
    twitter: { card: "summary_large_image", images: ["/personalPicture2.png"] },
  };
}

export const viewport: Viewport = {
  themeColor: "#05131e",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className="antialiased">
      <body className="font-sans">
        <LanguageProvider lang={lang}>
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
