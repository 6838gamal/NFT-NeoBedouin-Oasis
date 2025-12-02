
"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Nft } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/use-language';

type NftCardProps = {
  nft: Nft;
};

const rarityColors = {
  Common: 'bg-gray-500',
  Uncommon: 'bg-green-500',
  Rare: 'bg-blue-500',
  Mythic: 'bg-purple-600',
};

export function NftCard({ nft }: NftCardProps) {
  const { t } = useLanguage();
  return (
    <Link href={`/gallery/${nft.id}`}>
      <Card className="group overflow-hidden relative border-2 border-transparent hover:border-accent hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300">
        <CardHeader className="p-0">
          <div className="aspect-square relative">
            <Image
              src={nft.image}
              alt={nft.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={nft.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
        </CardHeader>
        <CardContent className="p-4 absolute bottom-0 left-0 right-0">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="font-headline text-lg font-bold text-white truncate">{nft.name}</h3>
            </div>
            <Badge className={cn("text-white", rarityColors[nft.rarity])}>{t(nft.rarityKey)}</Badge>
          </div>
        </CardContent>

        {/* Hover effect to show traits */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center">
            <h4 className="font-headline text-lg font-bold text-accent mb-2">{t('gallery_traits')}</h4>
            <ul className="space-y-1 text-sm text-white/90">
                {nft.traits.map(trait => (
                    <li key={trait.type} className="flex justify-between">
                        <span className="text-white/70">{t(trait.typeKey)}:</span>
                        <span>{t(trait.valueKey)}</span>
                    </li>
                ))}
            </ul>
        </div>
      </Card>
    </Link>
  );
}
