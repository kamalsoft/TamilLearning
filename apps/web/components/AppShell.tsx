"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// The same frame on every page: header, content, footer. The landing page supplies its own full-width sections.
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const landing = pathname === "/" || pathname === "";
  return (
    <>
      <SiteHeader />
      <main id="main" className={landing ? undefined : "main"}>{children}</main>
      <SiteFooter />
    </>
  );
}
