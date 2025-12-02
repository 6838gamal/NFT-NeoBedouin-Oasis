
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Countdown } from '@/components/shared/Countdown';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Box, Gem, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

const features = [
  {
    icon: <Box className="w-8 h-8 text-accent" />,
    titleKey: 'feature_collectibles_title',
    descriptionKey: 'feature_collectibles_desc',
  },
  {
    icon: <Gem className="w-8 h-8 text-accent" />,
    titleKey: 'feature_rewards_title',
    descriptionKey: 'feature_rewards_desc',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent" />,
    titleKey: 'feature_ownership_title',
    descriptionKey: 'feature_ownership_desc',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-screen flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 flex flex-col items-center gap-6 p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-shadow-gold animate-fade-in-down text-primary-foreground">
            {t('hero_title')}
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-primary-foreground/90 animate-fade-in-up">
            {t('hero_subtitle')}
          </p>
          <div className="flex gap-4 animate-fade-in-up animation-delay-300">
            <Button asChild size="lg" className="font-headline">
              <Link href="/mint">{t('hero_mint_button')} <ArrowRight className="ml-2" /></Link>
            </Button>
             <Button asChild size="lg" variant="outline" className="font-headline">
              <Link href="/gallery">{t('nav_my_collection')}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="w-full py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-primary">{t('countdown_title')}</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">{t('countdown_subtitle')}</p>
          <Countdown />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {features.map((feature) => (
              <div key={feature.titleKey} className="flex flex-col items-center text-center p-6 rounded-lg bg-card/50 transition-all hover:shadow-xl hover:-translate-y-2">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold mb-2 text-primary">{t(feature.titleKey)}</h3>
                <p className="text-muted-foreground">{t(feature.descriptionKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
