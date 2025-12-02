
"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Minus, Plus, Zap } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

const MINT_PRICE = 0.08;
const MAX_MINT_PER_WALLET = 5;
const TOTAL_SUPPLY = 10000;
const MINTED_COUNT = 4321;

export default function MintPage() {
  const [mintAmount, setMintAmount] = useState(1);
  const [isMinting, setIsMinting] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const previewImage = PlaceHolderImages.find(p => p.id === 'nft-1');

  const handleMint = async () => {
    setIsMinting(true);
    // Simulate minting process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsMinting(false);
    toast({
      title: t('mint_toast_success_title'),
      description: t('mint_toast_success_desc', { count: mintAmount }),
      variant: "default",
    });
  };

  const increment = () => setMintAmount(prev => Math.min(prev + 1, MAX_MINT_PER_WALLET));
  const decrement = () => setMintAmount(prev => Math.max(1, prev - 1));

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="flex justify-center">
          <Card className="overflow-hidden shadow-2xl shadow-primary/20 w-full max-w-md">
            {previewImage &&
              <Image
                src={previewImage.imageUrl}
                alt="NFT Preview"
                width={500}
                height={500}
                className="w-full h-auto object-cover"
                data-ai-hint={previewImage.imageHint}
              />
            }
          </Card>
        </div>
        <div>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-4xl">{t('mint_title')}</CardTitle>
              <CardDescription>
                {t('mint_subtitle')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                <div className="font-bold text-lg">{t('mint_price')}</div>
                <div className="font-headline text-xl">{MINT_PRICE} ETH</div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mint-amount" className="font-bold text-lg">{t('mint_amount')}</Label>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon" onClick={decrement} disabled={mintAmount <= 1}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    id="mint-amount"
                    type="number"
                    value={mintAmount}
                    readOnly
                    className="text-center font-bold text-xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <Button variant="outline" size="icon" onClick={increment} disabled={mintAmount >= MAX_MINT_PER_WALLET}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                 <p className="text-sm text-muted-foreground text-right">{t('mint_max_per_wallet', { max: MAX_MINT_PER_WALLET })}</p>
              </div>

              <div className="flex justify-between items-center p-4 border-t border-b">
                 <div className="font-bold text-lg">{t('mint_total')}</div>
                 <div className="font-headline text-xl">{(MINT_PRICE * mintAmount).toFixed(3)} ETH</div>
              </div>

              <Button size="lg" className="w-full font-headline text-lg" onClick={handleMint} disabled={isMinting}>
                {isMinting ? t('mint_button_minting') : <><Zap className="mr-2"/> {t('nav_mint')}</>}
              </Button>

              <div className="text-center text-muted-foreground">
                <p>{t('mint_minted_count', { minted: MINTED_COUNT, total: TOTAL_SUPPLY })}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
