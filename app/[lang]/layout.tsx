import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";
import "../nocturno.css";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "../providers";
import { LANGS, SITE_URL, isLang, pageMetadata, type Lang } from "../i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const META = {
  en: {
    title: "Budpoint: budgets and shared expenses for iPhone",
    description: "Track your spending, budgets and shared expenses on iPhone. Split a bill and only your share counts in your budget. Free on the App Store.",
  },
  es: {
    title: "Budpoint: presupuestos y gastos compartidos para iPhone",
    description: "Lleva tus gastos, tus presupuestos y los gastos que compartes en tu iPhone. Divide una cuenta y a tu presupuesto solo entra tu parte. Gratis en la App Store.",
  },
};

// Only /en and /es exist; any other first segment is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map(lang => ({ lang }));
}

type Params = Promise<{ lang: string }>;

async function langOf(params: Params): Promise<Lang> {
  const { lang } = await params;
  return isLang(lang) ? lang : "en";
}

// Defaults for the whole site, plus the home page's own title and hreflang links.
// Other pages override title, description, alternates and openGraph with pageMetadata().
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = await langOf(params);
  return {
    metadataBase: new URL(SITE_URL),
    // Safari on iPhone shows a banner to open or download the app
    itunes: { appId: "6747272785" },
    keywords: lang === "es"
      ? ["app de presupuesto", "control de gastos", "gastos compartidos", "dividir cuentas", "finanzas personales", "iPhone"]
      : ["budget app", "expense tracker", "split expenses", "personal finance", "iPhone"],
    authors: [{ name: "Budpoint" }],
    creator: "Budpoint",
    publisher: "Budpoint",
    robots: { index: true, follow: true },
    other: {
      // Status bar colors are the theme-color metas in <head>, kept in sync by ThemeContext
      'color-scheme': 'light dark',
      'apple-mobile-web-app-capable': 'yes',
      // Android Chrome specific
      'mobile-web-app-capable': 'yes',
    },
    ...pageMetadata(lang, "/", META[lang]),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Params;
}>) {
  const lang = await langOf(params);
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Dynamic theme color meta tags for mobile status bar */}
        <meta name="theme-color" content="#F4F5F7" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0D0E12" media="(prefers-color-scheme: dark)" />
        {/* iOS Safari status bar styling */}
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Viewport meta for proper mobile rendering */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* Anti-FOUC Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('budpoint-theme') === 'dark' || (!('budpoint-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased preload`}
        suppressHydrationWarning
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                document.body.classList.remove("preload");
                var ua = navigator.userAgent.toLowerCase();
                if (ua.indexOf('safari') > -1 && ua.indexOf('chrome') === -1 && ua.indexOf('crios') === -1 && ua.indexOf('fxios') === -1 && ua.indexOf('edgios') === -1) {
                  document.documentElement.classList.add('safari-browser');
                }
              })();
            `
          }}
        />
        <Providers lang={lang}>
          {children}
        </Providers>
        {/* Cookieless page views and the landing events in components/track.ts */}
        <Analytics />
      </body>
    </html>
  );
}
