
"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { nfts } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, MoveRight, Layers } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export default function NftDetailPage({ params }: { params: { id: string } }) {
  const nft = nfts.find((n) => n.id === params.id);
  const { t } = useLanguage();

  if (!nft) {
    notFound();
  }

  const rarityColors: { [key: string]: string } = {
    Common: "bg-gray-500",
    Uncommon: "bg-green-500",
    Rare: "bg-blue-500",
    Mythic: "bg-purple-600",
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        <div className="md:col-span-2 flex justify-center">
          <Card className="overflow-hidden shadow-2xl shadow-primary/20 w-full max-w-md">
            <Image
              src={nft.image}
              alt={nft.name}
              width={500}
              height={500}
              className="w-full h-auto object-cover"
              data-ai-hint={nft.imageHint}
              priority
            />
          </Card>
        </div>
        <div className="md:col-span-3">
          <Card className="h-full shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="font-headline text-4xl">{nft.name}</CardTitle>
                <Badge className={`text-white text-base ${rarityColors[nft.rarity]}`}>
                  {t(nft.rarityKey)}
                </Badge>
              </div>
              <CardDescription>
                {t('gallery_owned_by')} <span className="font-mono text-accent">{nft.owner}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Separator className="my-4" />
              <div>
                <h3 className="text-xl font-headline font-semibold mb-4">{t('gallery_traits')}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {nft.traits.map((trait) => (
                    <div key={trait.type} className="p-3 bg-secondary rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">{t(trait.typeKey)}</p>
                      <p className="font-semibold">{t(trait.valueKey)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Separator className="my-6" />
              <div>
                <h3 className="text-xl font-headline font-semibold mb-4">{t('gallery_actions')}</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="flex-1">
                    <Link href="#">
                      <ExternalLink className="mr-2" /> {t('gallery_view_on_marketplace')}
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="flex-1">
                    <Link href="/staking">
                      <Layers className="mr-2" /> {t('nav_staking')}
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="flex-1">
                    <Link href="#">
                      <MoveRight className="mr-2" /> {t('gallery_transfer')}
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
