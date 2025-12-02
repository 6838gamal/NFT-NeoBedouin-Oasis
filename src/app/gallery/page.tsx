
"use client";

import { useState } from 'react';
import { NftCard } from '@/components/shared/NftCard';
import { nfts as allNfts } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

const rarities = [
    { value: 'All', labelKey: 'gallery_all' },
    { value: 'Common', labelKey: 'rarity_common' },
    { value: 'Uncommon', labelKey: 'rarity_uncommon' },
    { value: 'Rare', labelKey: 'rarity_rare' },
    { value: 'Mythic', labelKey: 'rarity_mythic' },
];
// In a real app, this would be dynamically generated from NFT metadata
const traits = [
    { value: 'All', labelKey: 'gallery_all' },
    { value: 'Golden Keffiyeh', labelKey: 'trait_value_golden_keffiyeh' },
    { value: 'Neon Visor', labelKey: 'trait_value_neon_visor' },
    { value: 'Holographic Palm', labelKey: 'trait_value_holographic_palm' },
    { value: 'Chrome Plating', labelKey: 'trait_value_chrome_plating' },
];

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [rarityFilter, setRarityFilter] = useState('All');
  const [traitFilter, setTraitFilter] = useState('All');
  const { t } = useLanguage();

  const filteredNfts = allNfts
    .filter(nft => nft.owner === '0x12...aBcd') // Simulating owned NFTs
    .filter(nft => searchTerm === '' || nft.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(nft => rarityFilter === 'All' || nft.rarity === rarityFilter)
    .filter(nft => traitFilter === 'All' || nft.traits.some(t => t.value === traitFilter));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">{t('gallery_title')}</h1>
        <p className="text-muted-foreground text-lg">{t('gallery_subtitle')}</p>
      </div>

      <div className="mb-8 p-4 bg-card rounded-lg shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder={t('gallery_search_placeholder')}
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Select value={rarityFilter} onValueChange={setRarityFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder={t('gallery_filter_rarity')} />
            </SelectTrigger>
            <SelectContent>
              {rarities.map(r => <SelectItem key={r.value} value={r.value}>{t(r.labelKey)}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={traitFilter} onValueChange={setTraitFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder={t('gallery_filter_trait')} />
            </SelectTrigger>
            <SelectContent>
              {traits.map(trait => <SelectItem key={trait.value} value={trait.value}>{t(trait.labelKey)}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredNfts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredNfts.map((nft) => (
            <NftCard key={nft.id} nft={nft} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">{t('gallery_no_nfts_title')}</h2>
          <p className="text-muted-foreground">{t('gallery_no_nfts_desc')}</p>
        </div>
      )}
    </div>
  );
}
