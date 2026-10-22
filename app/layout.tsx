import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"] });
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
  themeColor: "#0a1430",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} antialiased`}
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
