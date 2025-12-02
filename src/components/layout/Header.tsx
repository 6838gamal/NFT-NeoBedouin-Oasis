
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { WalletConnectButton } from "@/components/shared/WalletConnectButton";
import { Logo } from "@/components/icons/Logo";
import { useLanguage } from "@/hooks/use-language";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from "lucide-react";

const navLinks = [
  { href: "/mint", labelKey: "nav_mint" },
  { href: "/gallery", labelKey: "nav_my_collection" },
  { href: "/staking", labelKey: "nav_staking" },
  { href: "/about", labelKey: "nav_roadmap" },
  { href: "/admin", labelKey: "nav_admin" },
];

function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Globe />
                    <span className="sr-only">Change language</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('en')} disabled={language === 'en'}>
                    English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('ar')} disabled={language === 'ar'}>
                    العربية
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, isMobileMenuOpen, setMobileMenuOpen, language, dir } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const NavItems = ({ isMobile = false }) => (
    navLinks.map((link) => (
      <Button
        key={link.href}
        variant="ghost"
        asChild
        className={cn(
          "font-headline tracking-wide",
          pathname === link.href
            ? "text-accent"
            : "text-primary-foreground/80 hover:text-accent",
          isMobile && "w-full justify-start text-lg"
        )}
        onClick={() => isMobile && setMobileMenuOpen(false)}
      >
        <Link href={link.href}>{t(link.labelKey)}</Link>
      </Button>
    ))
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-sm shadow-lg" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-foreground hover:text-accent transition-colors">
          <Logo className="h-8 w-8" />
          <span className="font-headline text-xl font-bold tracking-wider hidden sm:block">
            {t('project_name')}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <NavItems />
        </nav>
        
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
           <div className="hidden md:block">
            <WalletConnectButton />
          </div>
          <Sheet key={language} open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
             <Button variant="ghost" size="icon" className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(true)}>
                <Menu />
              </Button>
            <SheetContent side={dir === 'rtl' ? 'right' : 'left'} className="bg-background text-foreground border-l-border/20">
                <SheetHeader>
                   <SheetTitle className="sr-only">{t('mobile_menu_title')}</SheetTitle>
                </SheetHeader>
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center border-b border-border/20 pb-4">
                   <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2">
                      <Logo className="h-8 w-8 text-accent" />
                      <span className="font-headline text-xl font-bold">{t('project_name')}</span>
                   </Link>
                   <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                      <X/>
                   </Button>
                </div>
                <nav className="flex flex-col gap-4 mt-8">
                  <NavItems isMobile={true} />
                </nav>
                <div className="mt-auto pt-8">
                  <WalletConnectButton className="w-full" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
