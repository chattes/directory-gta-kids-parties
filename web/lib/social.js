import { SITE_URL, SITE_NAME } from './site';

export const HOME_TITLE = 'Toronto Birthday Parties — Kids Party Venues Across the GTA';

export const homeDescription = (count) =>
  `${count} hand-curated kids birthday party venues across the GTA — verified party packages, ratings and pricing, searchable by city.`;

// openGraph + twitter tags for one page. Next replaces (does not merge) these objects
// from the layout, so every field a page needs is set here.
// `image` is a key served by app/og/[...key]/route.jsx.
export function socialMeta({ title, description, path, image = 'site/home', type = 'website', modifiedTime }) {
  const images = [{ url: `${SITE_URL}/og/${image}`, width: 1200, height: 630, alt: title }];
  return {
    openGraph: {
      type,
      locale: 'en_CA',
      siteName: SITE_NAME,
      title,
      description,
      url: `${SITE_URL}${path}`,
      images,
      ...(type === 'article' ? { authors: [SITE_NAME], ...(modifiedTime ? { modifiedTime } : {}) } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

// Newest lastVerified date in a venue list, for article:modified_time.
export const lastChecked = (list) => list.map((v) => v.lastVerified).filter(Boolean).sort().at(-1);
