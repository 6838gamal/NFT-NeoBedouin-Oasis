
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons/Logo";
import { useLanguage } from "@/hooks/use-language";


const socialLinks = [
  { name: 'Twitter', href: '#' },
  { name: 'Discord', href: '#' },
  { name: 'Telegram', href: '#' },
  { name: 'OpenSea', href: '#' },
];

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 text-foreground hover:text-accent transition-colors mb-4">
              <Logo className="h-8 w-8" />
              <span className="font-headline text-xl font-bold tracking-wider">
                {t('project_name')}
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              {t('footer_description')}
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="font-headline font-semibold mb-4 text-foreground">{t('footer_community')}</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {socialLinks.slice(0, 2).map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="hover:text-accent transition-colors">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                 <h4 className="font-headline font-semibold mb-4 text-foreground">{t('footer_market')}</h4>
                 <ul className="space-y-2 text-muted-foreground">
                  {socialLinks.slice(2, 4).map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="hover:text-accent transition-colors">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
               <div>
                <h4 className="font-headline font-semibold mb-4 text-foreground">{t('footer_navigation')}</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/mint" className="hover:text-accent transition-colors">{t('nav_mint')}</Link></li>
                  <li><Link href="/about" className="hover:text-accent transition-colors">{t('nav_roadmap')}</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {t('project_name')}. {t('footer_rights')}.</p>
        </div>
      </div>
    </footer>
  );
}
