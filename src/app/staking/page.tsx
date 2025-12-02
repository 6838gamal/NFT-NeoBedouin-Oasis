
"use client";

import { nfts } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Layers, Shield, Download } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export default function StakingPage() {
  const { t } = useLanguage();
  const stakedNfts = nfts.filter(nft => nft.staked);
  const unstakedNfts = nfts.filter(nft => !nft.staked && nft.owner === '0x12...aBcd');
  const rewards = (stakedNfts.length * 12.345).toFixed(4);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">{t('staking_title')}</h1>
        <p className="text-muted-foreground text-lg">{t('staking_subtitle')}</p>
      </div>
      
      {/* Overview Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('staking_staked_title')}</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stakedNfts.length}</div>
            <p className="text-xs text-muted-foreground">{t('staking_staked_desc', { count: stakedNfts.length + unstakedNfts.length })}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('staking_rewards_title')}</CardTitle>
             <span className="font-headline text-accent">O</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rewards}</div>
            <p className="text-xs text-muted-foreground">{t('staking_rewards_desc')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('staking_apy_title')}</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.5%</div>
            <p className="text-xs text-muted-foreground">{t('staking_apy_desc')}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Staked NFTs */}
        <Card>
          <CardHeader>
            <CardTitle>{t('staking_staked_assets_title')}</CardTitle>
            <CardDescription>{t('staking_staked_assets_desc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full mb-4" disabled={stakedNfts.length === 0}><Download className="mr-2"/> {t('staking_claim_all_button')}</Button>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>NFT</TableHead>
                    <TableHead>{t('rarity')}</TableHead>
                    <TableHead className="text-right">{t('action')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stakedNfts.length > 0 ? stakedNfts.map(nft => (
                    <TableRow key={nft.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <Image src={nft.image} alt={nft.name} width={40} height={40} className="rounded-md"/>
                        {nft.name}
                      </TableCell>
                      <TableCell><Badge variant="secondary">{t(nft.rarityKey)}</Badge></TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">{t('staking_unstake_button')}</Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center h-24">{t('staking_no_staked_nfts')}</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
        
        {/* Unstaked NFTs */}
        <Card>
          <CardHeader>
            <CardTitle>{t('staking_unstaked_assets_title')}</CardTitle>
            <CardDescription>{t('staking_unstaked_assets_desc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full mb-4" disabled={unstakedNfts.length === 0}><Layers className="mr-2"/> {t('staking_stake_all_button')}</Button>
             <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>NFT</TableHead>
                    <TableHead>{t('rarity')}</TableHead>
                    <TableHead className="text-right">{t('action')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {unstakedNfts.length > 0 ? unstakedNfts.map(nft => (
                    <TableRow key={nft.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <Image src={nft.image} alt={nft.name} width={40} height={40} className="rounded-md"/>
                        {nft.name}
                      </TableCell>
                      <TableCell><Badge variant="secondary">{t(nft.rarityKey)}</Badge></TableCell>
                      <TableCell className="text-right">
                        <Button variant="default" size="sm">{t('staking_stake_button')}</Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center h-24">{t('staking_no_unstaked_nfts')}</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
