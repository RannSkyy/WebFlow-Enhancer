import type { StaticImageData } from 'next/image';
import type { ProductImageKey } from './store-data';

import heroBarImg from '@/src/assets/images/hero_orange_protein_bar_1796222212825.jpg';
import stackedBarsImg from '@/src/assets/images/stacked_protein_bars_tower_1796222212300.jpg';
import chocoAlmondImg from '@/src/assets/images/flavor_chocolate_almond_bar_1796222213788.jpg';
import birthdayCakeImg from '@/src/assets/images/flavor_birthday_cake_bar_1796222214571.jpg';
import glazedDoughnutImg from '@/src/assets/images/flavor_glazed_doughnut_bar_1796222215083.jpg';
import crunchHandsImg from '@/src/assets/images/crunch_protein_bars_hands_1796222215307.jpg';

export const PRODUCT_IMAGES: Record<ProductImageKey, StaticImageData> = {
  heroBar: heroBarImg,
  stackedBars: stackedBarsImg,
  chocoAlmond: chocoAlmondImg,
  birthdayCake: birthdayCakeImg,
  glazedDoughnut: glazedDoughnutImg,
  crunchHands: crunchHandsImg,
};
