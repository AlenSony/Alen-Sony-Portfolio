import type { Metadata } from "next";
import "@fontsource/jersey-10/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import NavBar from "@/components/NavBar";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://alen-sony-portfolio.vercel.app"),
  title: "Alen Sony | Full-Stack Developer",
  description: "Explore Alen Sony’s software projects, from real-time reservations to local AI and multi-agent applications.",
  icons: { icon: "/cat.svg" },
  openGraph: { images: ["/lakeside.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <a className="skip" href="#projects">Skip to projects</a>
          <NavBar />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
