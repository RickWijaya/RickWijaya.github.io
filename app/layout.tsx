import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://rickwijaya.github.io"),
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
  icons: { icon: "/favicon-32.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.intro,
    url: "/",
    type: "website",
    images: [profile.photo],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfcfe",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${serif.variable} ${mono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables scroll reveals; if the app never hydrates, unhide everything after 3s. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},3000)",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
