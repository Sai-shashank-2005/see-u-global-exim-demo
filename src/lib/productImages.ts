import type { ImageMetadata } from 'astro';
import type { ProductCategorySlug, ProductSlug } from '@/data/products';

import aboutKhariBaoliImg from '@/assets/images/products/about-khari-baoli.webp';
import heroMaritimeVesselImg from '@/assets/images/products/hero-maritime-vessel.webp';
import spicesCategoryImg from '@/assets/images/products/spices-category.webp';

import driedRedChilliesImg from '@/assets/images/products/dried-red-chillies.jpg';
import turmericImg from '@/assets/images/products/turmeric-export.jpg';
import blackPepperImg from '@/assets/images/products/black-pepper-export.jpg';
import cuminCorianderImg from '@/assets/images/products/cumin-coriander.jpg';
import tamarindImg from '@/assets/images/products/tamarind.jpg';
import coconutProductsImg from '@/assets/images/products/coconut-products.jpg';

export const heroTradeImage: ImageMetadata = heroMaritimeVesselImg;
export const aboutTradeImage: ImageMetadata = aboutKhariBaoliImg;
export const aboutSecondaryImage: ImageMetadata = spicesCategoryImg;

export const productImages: Record<ProductSlug, ImageMetadata> = {
  'dried-red-chillies': driedRedChilliesImg,
  turmeric: turmericImg,
  'black-pepper': blackPepperImg,
  'cumin-coriander': cuminCorianderImg,
  tamarind: tamarindImg,
  'coconut-products': coconutProductsImg,
};

export const categoryImages: Record<ProductCategorySlug, ImageMetadata> = {
  spices: driedRedChilliesImg,
  'agro-products': coconutProductsImg,
};

export function getProductImage(slug: ProductSlug): ImageMetadata {
  return productImages[slug];
}

export function getCategoryImage(categorySlug: ProductCategorySlug): ImageMetadata {
  return categoryImages[categorySlug];
}
