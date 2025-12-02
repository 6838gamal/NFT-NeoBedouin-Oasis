
import { PlaceHolderImages } from "./placeholder-images";

export type NftTrait = {
  type: string;
  typeKey: string;
  value: string;
  valueKey: string;
};

export type Nft = {
  id: string;
  name: string;
  image: string;
  imageHint: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Mythic';
  rarityKey: string;
  traits: NftTrait[];
  owner: string;
  staked: boolean;
};

const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return {
        url: img?.imageUrl || `https://picsum.photos/seed/${id}/500/500`,
        hint: img?.imageHint || 'placeholder'
    }
}

export const nfts: Nft[] = [
  {
    id: '1',
    name: 'Cyber Bedouin #001',
    image: getImage('nft-1').url,
    imageHint: getImage('nft-1').hint,
    rarity: 'Mythic',
    rarityKey: 'rarity_mythic',
    traits: [
      { type: 'Headwear', typeKey: 'trait_type_headwear', value: 'Golden Keffiyeh', valueKey: 'trait_value_golden_keffiyeh' },
      { type: 'Eyes', typeKey: 'trait_type_eyes', value: 'Neon Visor', valueKey: 'trait_value_neon_visor' },
      { type: 'Background', typeKey: 'trait_type_background', value: 'Dune Sea', valueKey: 'trait_value_dune_sea' },
    ],
    owner: '0x12...aBcd',
    staked: true,
  },
  {
    id: '2',
    name: 'Oasis Drone #002',
    image: getImage('nft-2').url,
    imageHint: getImage('nft-2').hint,
    rarity: 'Rare',
    rarityKey: 'rarity_rare',
    traits: [
      { type: 'Body', typeKey: 'trait_type_body', value: 'Holographic Palm', valueKey: 'trait_value_holographic_palm' },
      { type: 'Aura', typeKey: 'trait_type_aura', value: 'Aqua Glow', valueKey: 'trait_value_aqua_glow' },
      { type: 'Background', typeKey: 'trait_type_background', value: 'Night Sky', valueKey: 'trait_value_night_sky' },
    ],
    owner: '0x12...aBcd',
    staked: true,
  },
  {
    id: '3',
    name: 'Mecha Camel #003',
    image: getImage('nft-3').url,
    imageHint: getImage('nft-3').hint,
    rarity: 'Rare',
    rarityKey: 'rarity_rare',
    traits: [
      { type: 'Armor', typeKey: 'trait_type_armor', value: 'Chrome Plating', valueKey: 'trait_value_chrome_plating' },
      { type: 'Saddle', typeKey: 'trait_type_saddle', value: 'Energy Cell', valueKey: 'trait_value_energy_cell' },
      { type: 'Background', typeKey: 'trait_type_background', value: 'Cyberpunk City', valueKey: 'trait_value_cyberpunk_city' },
    ],
    owner: '0x34...eFgh',
    staked: false,
  },
  {
    id: '4',
    name: 'Astro-Labe #004',
    image: getImage('nft-4').url,
    imageHint: getImage('nft-4').hint,
    rarity: 'Uncommon',
    rarityKey: 'rarity_uncommon',
    traits: [
      { type: 'Material', typeKey: 'trait_type_material', value: 'Brass', valueKey: 'trait_value_brass' },
      { type: 'Circuits', typeKey: 'trait_type_circuits', value: 'Glowing', valueKey: 'trait_value_glowing' },
      { type: 'Background', typeKey: 'trait_type_background', value: 'Star Map', valueKey: 'trait_value_star_map' },
    ],
    owner: '0x12...aBcd',
    staked: false,
  },
  {
    id: '5',
    name: 'Plasma Scimitar #005',
    image: getImage('nft-5').url,
    imageHint: getImage('nft-5').hint,
    rarity: 'Uncommon',
    rarityKey: 'rarity_uncommon',
    traits: [
        { type: 'Blade', typeKey: 'trait_type_blade', value: 'Pulsing Energy', valueKey: 'trait_value_pulsing_energy' },
        { type: 'Hilt', typeKey: 'trait_type_hilt', value: 'Ornate Gold', valueKey: 'trait_value_ornate_gold' },
        { type: 'Background', typeKey: 'trait_type_background', value: 'Armory', valueKey: 'trait_value_armory' },
    ],
    owner: '0x12...aBcd',
    staked: true,
  },
  {
    id: '6',
    name: 'Silk Route Map #006',
    image: getImage('nft-6').url,
    imageHint: getImage('nft-6').hint,
    rarity: 'Common',
    rarityKey: 'rarity_common',
    traits: [
        { type: 'Projection', typeKey: 'trait_type_projection', value: 'Holographic', valueKey: 'trait_value_holographic' },
        { type: 'Data', typeKey: 'trait_type_data', value: 'Spice Trade', valueKey: 'trait_value_spice_trade' },
        { type: 'Background', typeKey: 'trait_type_background', value: 'Observatory', valueKey: 'trait_value_observatory' },
    ],
    owner: '0x56...iJkl',
    staked: false,
  }
];

export const teamMembers = [
  { name: 'Nadir Al-Farsi', role: 'Project Lead & Visionary', roleKey: 'team_role_lead', image: getImage('team-1').url, imageHint: getImage('team-1').hint },
  { name: 'Zahra Al-Jamil', role: 'Lead Artist & Designer', roleKey: 'team_role_artist', image: getImage('team-2').url, imageHint: getImage('team-2').hint },
  { name: 'Kenji Tanaka', role: 'Lead Blockchain Developer', roleKey: 'team_role_developer', image: getImage('team-3').url, imageHint: getImage('team-3').hint },
];

export const roadmapStages = [
    { phase: 1, title: 'The Genesis Mint', titleKey: 'roadmap_stage1_title', description: 'Launch of the first NeoBedouin collection. Presale and public minting events.', descriptionKey: 'roadmap_stage1_desc', status: 'Completed' },
    { phase: 2, title: 'Staking & $OASIS Token', titleKey: 'roadmap_stage2_title', description: 'Introduction of the staking mechanism. Holders can earn $OASIS tokens by staking their NFTs.', descriptionKey: 'roadmap_stage2_desc', status: 'In Progress' },
    { phase: 3, title: 'Marketplace Launch', titleKey: 'roadmap_stage3_title', description: 'A dedicated marketplace for trading NeoBedouin NFTs with lower fees and exclusive features.', descriptionKey: 'roadmap_stage3_desc', status: 'Planned' },
    { phase: 4, title: 'The Second Tribe', titleKey: 'roadmap_stage4_title', description: 'Expansion of the NeoBedouin universe with a new companion collection.', descriptionKey: 'roadmap_stage4_desc', status: 'Planned' },
    { phase: 5, title: 'Metaverse Integration', titleKey: 'roadmap_stage5_title', description: 'Bringing NeoBedouin assets into a major metaverse platform for holders to explore and interact.', descriptionKey: 'roadmap_stage5_desc', status: 'Planned' },
];

export const salesData = [
    { name: 'Day 1', Sales: 4000 },
    { name: 'Day 2', Sales: 3000 },
    { name: 'Day 3', Sales: 2000 },
    { name: 'Day 4', Sales: 2780 },
    { name: 'Day 5', Sales: 1890 },
    { name: 'Day 6', Sales: 2390 },
    { name: 'Day 7', Sales: 3490 },
];
  
export const usersData = [
    { date: 'Jan 1', 'Active Users': 2400 },
    { date: 'Jan 2', 'Active Users': 1398 },
    { date: 'Jan 3', 'Active Users': 9800 },
    { date: 'Jan 4', 'Active Users': 3908 },
    { date: 'Jan 5', 'Active Users': 4800 },
    { date: 'Jan 6', 'Active Users': 3800 },
    { date: 'Jan 7', 'Active Users': 4300 },
];
  
export const rarityData = [
    { name: 'rarity_common', value: 5500, fill: "hsl(var(--chart-3))" },
    { name: 'rarity_uncommon', value: 3000, fill: "hsl(var(--chart-4))" },
    { name: 'rarity_rare', value: 1400, fill: "hsl(var(--chart-2))" },
    { name: 'rarity_mythic', value: 100, fill: "hsl(var(--chart-5))" },
];
