import type { ImageMetadata } from 'astro';
import type { ProductSlug } from '@/data/products';

import aboutKhariBaoliImg from '@/assets/images/products/about-khari-baoli.webp';
import heroImg from '@/assets/images/products/hero.webp';
import heroMobileImg from '@/assets/images/products/hero-mobile.webp';
import spicesCategoryImg from '@/assets/images/products/spices-category.webp';

import driedRedChilliesImg from '@/assets/images/products/dried-red-chillies.jpg';
import turmericImg from '@/assets/images/products/turmeric-export.jpg';
import blackPepperImg from '@/assets/images/products/black-pepper-export.jpg';
import cuminCorianderImg from '@/assets/images/products/cumin-coriander.jpg';
import coconutProductsImg from '@/assets/images/products/coconut-oil.png';

export const heroTradeImage: ImageMetadata = heroImg;
export const heroMobileImage: ImageMetadata = heroMobileImg;
export const aboutTradeImage: ImageMetadata = aboutKhariBaoliImg;
export const aboutSecondaryImage: ImageMetadata = spicesCategoryImg;

export const productImages: Record<ProductSlug, ImageMetadata> = {
  'coconut-products': coconutProductsImg,
  'dried-red-chillies': driedRedChilliesImg,
  turmeric: turmericImg,
  'black-pepper': blackPepperImg,
  'cumin-coriander': cuminCorianderImg,
};

export function getProductImage(slug: ProductSlug): ImageMetadata {
  return productImages[slug];
}
