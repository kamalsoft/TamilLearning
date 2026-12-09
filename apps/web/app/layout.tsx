import type { Metadata, Viewport } from "next";
import { Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { ProfileProvider } from "@/components/ProfileProvider";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: "தமிழ் | TAMIZH — Learn Tamil",
  description: "Learn Tamil script, vocabulary and more. Prototype with demo content.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080F2E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={tamil.variable} data-theme="royal-night" data-mode="adults">
      <body>
        <ProfileProvider>
          <AppShell>{children}</AppShell>
        </ProfileProvider>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
