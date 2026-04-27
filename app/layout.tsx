import "./globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { defaultLocale, isLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://aitower.io"),
  title: {
    default: "AI Tower",
    template: "%s | AI Tower"
  },
  description:
    "AI Tower is the control layer for AI, enforcing policies, approvals, blocking, and audit before execution.",
  applicationName: "AI Tower",
  icons: {
    icon: "/favicon.ico"
  }
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const headerStore = await headers();
  const currentLocale = headerStore.get("x-current-locale");
  const lang = currentLocale && isLocale(currentLocale) ? currentLocale : defaultLocale;

  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
