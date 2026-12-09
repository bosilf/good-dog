import type { Metadata } from "next";
import { Nunito, DM_Sans, Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const nunito = Nunito({
  variable: "--font-nunito-family",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans-family",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Good Dog",
  description: "All breeds represented. All dogs welcome. Join the union.",
  icons: {
    icon: [
      {
        url: "/logo.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/paw-light.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full font-sans antialiased ${nunito.variable} ${dmSans.variable} ${geist.variable} `}
    >
      <body className="flex min-h-full flex-col bg-canvas font-dm-sans">
        {children}
      </body>
    </html>
  );
}
