import { CORE_BRAND_REVIEWS, type BrandDeepReview } from './reviews-core';
import { DATABASE_BRAND_REVIEWS } from './reviews-db';

export type { BrandDeepReview, BrandFaqItem, BrandReviewSection } from './reviews-core';

export const ALL_BRAND_REVIEWS: Record<string, BrandDeepReview> = {
  ...CORE_BRAND_REVIEWS,
  ...DATABASE_BRAND_REVIEWS,
};

export function getBrandDeepReview(slug: string): BrandDeepReview | undefined {
  return ALL_BRAND_REVIEWS[slug];
}
