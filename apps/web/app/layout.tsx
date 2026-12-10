import type { Metadata, Viewport } from "next";
import { Noto_Sans_Tamil, Fredoka, Nunito, Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { ProfileProvider } from "@/components/ProfileProvider";
import { MotionRoot } from "@/components/motion";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

// Persona fonts (docs/ui_overhaul_spec.md §1). Only the variable names are used; globals.css picks them per theme.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "தமிழ் | TAMIZH — Learn Tamil",
  description: "Learn Tamil script, vocabulary and more. Prototype with demo content.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080F2E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tamil.variable} ${fredoka.variable} ${nunito.variable} ${jakarta.variable} ${inter.variable} ${jetbrains.variable}`} data-theme="sky" data-mode="adults" data-layout="classic">
      <body>
        <MotionRoot>
          <ProfileProvider>
            <AppShell>{children}</AppShell>
          </ProfileProvider>
        </MotionRoot>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
