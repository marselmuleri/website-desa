import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { AppProvider } from "@/components/app-provider";
import { SiteShell } from "@/components/site-shell";
import { ADMIN_AUTH_COOKIE } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Kalender Digital Desa Sambilawang",
  description: "Sistem pendataan penduduk Desa Sambilawang berbasis kalender digital.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get(ADMIN_AUTH_COOKIE)?.value === "1";

  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <AppProvider initialIsAdmin={isAdmin}>
          <SiteShell>{children}</SiteShell>
        </AppProvider>
      </body>
    </html>
  );
}
