import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/newsreader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "EasyAgent: Hire an AI employee that gets work done", template: "%s | EasyAgent" },
  description: "EasyAgent is the AI employee that plugs into your tools, learns how you work, and takes real work off your plate.",
  icons: { icon: "/icon.png", apple: "/logo.png" },
  openGraph: { title: "EasyAgent", description: "Hire an AI employee that gets work done.", images: ["/logo.png"] },
};
export const viewport: Viewport = { themeColor: "#FCFAF5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
