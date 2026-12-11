import type { ImageMetadata } from 'astro';
import type { ProductCategorySlug, ProductSlug } from '@/data/products';

import aboutKhariBaoliImg from '@/assets/images/products/about-khari-baoli.webp';
import heroMaritimeVesselImg from '@/assets/images/products/hero-maritime-vessel.webp';
import spicesCategoryImg from '@/assets/images/products/spices-category.webp';

import freshFruitsImg from '@/assets/images/products/fresh-fruits.webp';
import driedFruitsImg from '@/assets/images/products/dried-fruits.webp';
import freshOnionsImg from '@/assets/images/products/fresh-onions.webp';
import freshVegetablesImg from '@/assets/images/products/fresh-vegetables.webp';
import driedVegetablesImg from '@/assets/images/products/dried-vegetables.webp';
import potatoesImg from '@/assets/images/products/potatoes.webp';
import moringaDrumstickImg from '@/assets/images/products/moringa-drumstick.webp';
import tomatoImg from '@/assets/images/products/tomato.webp';
import blackPepperImg from '@/assets/images/products/black-pepper.webp';
import cuminImg from '@/assets/images/products/cumin.webp';
import turmericImg from '@/assets/images/products/turmeric.webp';
import cardamomImg from '@/assets/images/products/cardamom.webp';
import driedChilliImg from '@/assets/images/products/dried-chilli.webp';
import redChilliImg from '@/assets/images/products/red-chilli.webp';
import greenChilliImg from '@/assets/images/products/green-chilli.webp';
import clovesImg from '@/assets/images/products/cloves.webp';
import gingerImg from '@/assets/images/products/ginger.webp';
import garlicImg from '@/assets/images/products/garlic.webp';
import coconutImg from '@/assets/images/products/coconut.webp';
import basmatiRiceImg from '@/assets/images/products/basmati-rice.webp';
import ponniRiceImg from '@/assets/images/products/ponni-rice.webp';
import sonaMasooriRiceImg from '@/assets/images/products/sona-masoori-rice.webp';
import jeeraSambaRiceImg from '@/assets/images/products/jeera-samba-rice.webp';
import ir64RiceImg from '@/assets/images/products/ir64-rice.webp';
import brownRiceImg from '@/assets/images/products/brown-rice.webp';
import chickpeasImg from '@/assets/images/products/chickpeas.webp';
import eggsImg from '@/assets/images/products/eggs.webp';

export const heroTradeImage: ImageMetadata = heroMaritimeVesselImg;
export const aboutTradeImage: ImageMetadata = aboutKhariBaoliImg;
export const aboutSecondaryImage: ImageMetadata = spicesCategoryImg;

export const productImages: Record<ProductSlug, ImageMetadata> = {
  'fresh-fruits': freshFruitsImg,
  'dried-fruits': driedFruitsImg,
  'fresh-onions': freshOnionsImg,
  'fresh-vegetables': freshVegetablesImg,
  'dried-vegetables': driedVegetablesImg,
  potatoes: potatoesImg,
  'moringa-drumstick': moringaDrumstickImg,
  tomato: tomatoImg,
  'black-pepper': blackPepperImg,
  cumin: cuminImg,
  turmeric: turmericImg,
  cardamom: cardamomImg,
  'dried-chilli': driedChilliImg,
  'red-chilli': redChilliImg,
  'green-chilli': greenChilliImg,
  cloves: clovesImg,
  ginger: gingerImg,
  garlic: garlicImg,
  coconut: coconutImg,
  'basmati-rice': basmatiRiceImg,
  'ponni-rice': ponniRiceImg,
  'sona-masoori-rice': sonaMasooriRiceImg,
  'jeera-samba-rice': jeeraSambaRiceImg,
  'ir64-rice': ir64RiceImg,
  'brown-rice': brownRiceImg,
  chickpeas: chickpeasImg,
  eggs: eggsImg,
};

export const categoryImages: Record<ProductCategorySlug, ImageMetadata> = {
  fruits: freshFruitsImg,
  onions: freshOnionsImg,
  vegetables: freshVegetablesImg,
  spices: spicesCategoryImg,
  coconut: coconutImg,
  'rice-and-pulses': basmatiRiceImg,
  'other-products': eggsImg,
};

export function getProductImage(slug: ProductSlug): ImageMetadata {
  return productImages[slug];
}

export function getCategoryImage(categorySlug: ProductCategorySlug): ImageMetadata {
  return categoryImages[categorySlug];
}
