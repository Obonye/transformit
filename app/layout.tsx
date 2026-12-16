import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";

import { Providers } from "./providers";

import { getSiteSettings } from "@/sanity/content";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  return {
    title: {
      default: settings.name,
      template: `%s - ${settings.name}`,
    },
    description: settings.description,
    icons: {
      icon: settings.logoUrl ?? "/Asset 8@4x.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body className={clsx("min-h-screen bg-background  antialiased")}>
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <div className="relative flex flex-col min-h-screen">
            <Navbar settings={settings} />
            <main className="min-w-screen space-y-0  flex flex-col">
              {children}
            </main>
            <Footer settings={settings} />
          </div>
        </Providers>
      </body>
    </html>
  );
}
