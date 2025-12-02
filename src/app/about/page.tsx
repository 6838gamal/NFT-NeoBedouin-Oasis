
"use client";

import Image from 'next/image';
import { teamMembers, roadmapStages } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Circle, Loader } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/use-language';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* About Section */}
      <section className="mb-16 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">{t('about_title')}</h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          {t('about_description')}
        </p>
      </section>

      {/* Roadmap Section */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-10">{t('roadmap_title')}</h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
          {roadmapStages.map((stage, index) => {
            const isEven = index % 2 === 0;
            const statusIcon = stage.status === 'Completed' ? <CheckCircle className="text-green-500" /> : stage.status === 'In Progress' ? <Loader className="animate-spin text-accent" /> : <Circle className="text-muted-foreground" />;
            
            return (
              <div key={stage.phase} className={cn("relative flex items-center mb-12", isEven ? "justify-start" : "justify-end")}>
                <div className={cn("w-[calc(50%-2rem)]", isEven ? "text-right" : "text-left")}>
                  <p className="text-sm text-muted-foreground">{t('phase')} {stage.phase}</p>
                  <h3 className="font-headline font-bold text-xl mb-1">{t(stage.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(stage.descriptionKey)}</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 p-2 bg-background rounded-full border-2 border-border">
                  {statusIcon}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team Section */}
      <section className="mb-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-10">{t('team_title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center transition-all hover:shadow-xl hover:-translate-y-1">
              <CardContent className="p-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4 border-4 border-secondary"
                  data-ai-hint={member.imageHint}
                />
                <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                <p className="text-accent font-semibold">{t(member.roleKey)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Community Section */}
      <section>
        <Card className="bg-primary text-primary-foreground text-center">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">{t('community_title')}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="mb-6 max-w-xl mx-auto">{t('community_description')}</p>
                <div className="flex justify-center gap-4">
                    <Button variant="secondary" size="lg">{t('community_discord_button')}</Button>
                    <Button variant="outline" size="lg">{t('community_twitter_button')}</Button>
                </div>
            </CardContent>
        </Card>
      </section>
    </div>
  );
}
