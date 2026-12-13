import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontCormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fontMontserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata();

import CookieConsent from "@/components/CookieConsent";
import MaintenanceProvider from "@/components/MaintenanceProvider";
import QueryProvider from "@/components/QueryProvider";
import Script from "next/script";
import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full light" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${fontInter.className} ${fontInter.variable} ${fontCormorant.variable} ${fontSans.variable} ${fontMontserrat.variable} min-h-full bg-background text-text-main antialiased`}
      >
        <QueryProvider>
          <MaintenanceProvider>{children}</MaintenanceProvider>
        </QueryProvider>

        <CookieConsent />

        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#FFFFFF",
              color: "#222325",
              border: "1px solid #E4E5E7",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
              fontSize: "13px",
              fontWeight: "600",
            },
          }}
        />

        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JSX991ZJDX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JSX991ZJDX', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        <Script
          src={
            process.env.NEXT_PUBLIC_WIDGET_SCRIPT_URL ||
            "https://api.labtoai.com/widget.js"
          }
          data-api-key={
            process.env.NEXT_PUBLIC_WIDGET_API_KEY ||
            "aiw_live_02626d43ec0add07fb12343815623e278b99925eb64af8a9"
          }
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
