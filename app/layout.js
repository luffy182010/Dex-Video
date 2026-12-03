import { Inter } from "next/font/google";
import Providers from "@/components/Providers";
import AppShell from "@/components/AppShell";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "RIO VIDEO", template: "%s · RIO VIDEO" },
  description: "Discover and watch videos from YouTube in a fast, clean player experience.",
};

// Runs before the first paint so the saved theme and language are applied without a flash.
const initScript = `(function(){try{var s=JSON.parse(localStorage.getItem("rio:settings")||"{}");var h=document.documentElement;h.dataset.theme=s.theme==="light"?"light":"dark";if(s.language==="ar"){h.lang="ar";h.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
