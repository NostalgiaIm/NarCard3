export type CategoryMeta = {
  en?: string;
  subtitle?: string;
  glyph?: string;
  cover?: string;
  coverAlt?: string;
  coverPosition?: string;
  cardTags?: string[];
};

/**
 * Optional home-page category overrides, keyed by the article frontmatter `category`.
 *
 * Add a cover by placing a licensed image in `public/images/categories/` and setting:
 * Notes: {
 *   cover: '/images/categories/notes.webp',
 *   coverAlt: 'Description of the cover image',
 *   coverPosition: 'center 50%',
 * }
 *
 * Leave `cover` unset to use the themed placeholder. If `cardTags` is omitted,
 * the card falls back to the unique article tags in that category (up to seven).
 */
export const categoryMeta: Record<string, CategoryMeta> = {
  Notes: {
    cardTags: ['Example', 'Notes', 'Writing', 'Template', 'Introduction'],
  },
  Guide: {
    cardTags: ['Markdown', 'Editor', 'Formula', 'Showcase', 'Guide'],
  },
};
