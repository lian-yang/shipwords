export const gifSlugs = ['ai-gif-generator', 'ai-kissing-gif', 'ai-dance-gif'] as const;
export type GifSlug = (typeof gifSlugs)[number];
export const gifPaths = gifSlugs.map((slug) => `/${slug}`);
