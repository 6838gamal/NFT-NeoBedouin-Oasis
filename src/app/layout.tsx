
"use client";

import { cn } from "@/lib/utils";
import { Providers } from "@/app/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider, useLanguage } from "@/hooks/use-language";
import "./globals.css";

function AppLayout({ children }: { children: React.ReactNode }) {
  const { dir, language } = useLanguage();

  return (
    <html lang={language} dir={dir} suppressHydrationWarning>
      <head>
        <title>NFT NeoBedouin Oasis</title>
        <meta name="description" content="A minimal, luxurious, and futuristic NFT experience." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Poppins:wght@400;600&family=Tajawal:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased min-h-screen bg-background text-foreground flex flex-col")}>
        <Providers>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <AppLayout>{children}</AppLayout>
    </LanguageProvider>
  );
}
