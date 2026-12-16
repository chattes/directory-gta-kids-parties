// Share images (1200x630), generated at build time from the venue data.
// Only name, category, city, rating and price are drawn — never an address or coordinates.
import { ImageResponse } from 'next/og';
import { venues, cities, getVenue, getVenuesByCity, primaryTag, displayName } from '@/lib/venues';
import { IDEA_CITIES, ideaVenues } from '@/lib/ideas';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ['site', 'home'],
    ...venues.map((v) => ['venue', v.slug]),
    ...cities.map((c) => ['city', c.slug]),
    ...IDEA_CITIES.map((c) => ['ideas', c]),
  ].map((key) => ({ key }));
}

function card([kind, id]) {
  if (kind === 'venue') {
    const v = getVenue(id);
    return {
      eyebrow: `${primaryTag(v)} · ${v.city}`,
      heading: displayName(v.name),
      line: [
        v.rating ? `Rated ${v.rating.toFixed(1)} / 5 from ${v.reviews.toLocaleString('en-CA')} Google reviews` : null,
        v.fromPrice ? `Parties from $${v.fromPrice}` : null,
      ]
        .filter(Boolean)
        .join(' · ') || 'Kids birthday parties',
    };
  }
  if (kind === 'city') {
    const name = cities.find((c) => c.slug === id).name;
    return {
      eyebrow: `${getVenuesByCity(id).length} curated venues`,
      heading: `Kids Birthday Party Venues in ${name}`,
      line: 'Compare ratings, prices and party packages',
    };
  }
  if (kind === 'ideas') {
    const name = cities.find((c) => c.slug === id).name;
    return {
      eyebrow: `${ideaVenues(id).length} venues · by activity and age`,
      heading: `Birthday Party Ideas in ${name}`,
      line: 'Real venues with party details',
    };
  }
  return {
    eyebrow: `${venues.length} hand-curated venues`,
    heading: 'Kids Birthday Party Venues Across the GTA',
    line: 'Verified party packages, searchable by city',
  };
}

const dot = (color, size, pos) => (
  <div style={{ position: 'absolute', width: size, height: size, borderRadius: size, background: color, ...pos }} />
);

export async function GET(_request, { params }) {
  const { key } = await params;
  const { eyebrow, heading, line } = card(key);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#22174a',
          padding: '60px 90px',
          textAlign: 'center',
        }}
      >
        {dot('#ff8fc7', 34, { left: 74, top: 74 })}
        {dot('#ff5d4d', 34, { right: 90, bottom: 190 })}
        {dot('#4cb4f5', 34, { right: 72, top: 92 })}
        {dot('#ffc531', 34, { left: 64, bottom: 72 })}
        {dot('#33c9a0', 34, { right: 54, bottom: 92 })}
        <div style={{ display: 'flex', fontSize: 34, color: '#ff8fc7' }}>{eyebrow}</div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            margin: '28px 0',
            fontSize: heading.length > 45 ? 62 : 78,
            lineHeight: 1.15,
            color: '#ffc531',
          }}
        >
          {heading}
        </div>
        <div style={{ display: 'flex', fontSize: 34, color: '#fff3da' }}>{line}</div>
        <div style={{ display: 'flex', marginTop: 56, fontSize: 30, color: '#b9a7ff' }}>torontobirthdayparties.com</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
