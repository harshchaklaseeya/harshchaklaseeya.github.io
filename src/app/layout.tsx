import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const description =
  "Senior Software Engineer with 5+ years of experience shipping 14+ Android apps (Java, Kotlin, Jetpack Compose) reaching 20M+ users worldwide, powered by AI agent workflows and automation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://harshchaklaseeya.github.io"),
  title: "Harsh Chaklasiya · Senior Software Engineer · Mobile & AI Automation",
  description,
  openGraph: {
    title: "Harsh Chaklasiya · Senior Software Engineer · Mobile & AI Automation",
    description,
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/about.webp`],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7fafd",
};

const themeInit = `(function(){try{var d=new Date(),h=d.getHours(),m=d.getMonth(),tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}var south=["Pacific/Auckland","Pacific/Fiji","Pacific/Tongatapu","Africa/Johannesburg","Africa/Harare","Africa/Maputo","Africa/Windhoek","Africa/Lusaka","Africa/Gaborone","America/Sao_Paulo","America/Buenos_Aires","America/Santiago","America/Montevideo","America/Asuncion","America/La_Paz","America/Lima"];var southP=["Australia/","Antarctica/","America/Argentina/"];var asia=["Asia/Kolkata","Asia/Calcutta","Asia/Colombo","Asia/Dhaka","Asia/Kathmandu","Asia/Karachi","Asia/Thimphu","Asia/Yangon","Asia/Bangkok","Asia/Ho_Chi_Minh","Asia/Phnom_Penh","Asia/Vientiane","Asia/Jakarta","Asia/Makassar","Asia/Jayapura","Asia/Manila","Asia/Singapore","Asia/Kuala_Lumpur"];var isSouth=south.indexOf(tz)!==-1||southP.some(function(p){return tz.indexOf(p)===0});var isAsia=asia.indexOf(tz)!==-1;var autoSeason="winter";if(isSouth){autoSeason=(m===11||m<=2)?"summer":(m>=5&&m<=8)?"winter":"monsoon"}else if(isAsia){autoSeason=(m>=2&&m<=4)?"summer":(m>=5&&m<=8)?"monsoon":"winter"}else{autoSeason=(m>=5&&m<=8)?"summer":((m>=2&&m<=4)||m===9)?"monsoon":"winter"}var autoMode=(h>=6&&h<19)?"light":"dark";try{localStorage.removeItem("theme");localStorage.removeItem("theme-season");}catch(e){}document.documentElement.setAttribute("data-theme",autoMode);document.documentElement.setAttribute("data-season",autoSeason);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        {children}
      </body>
    </html>
  );
}
