import { Link } from '@tanstack/react-router';
import { RELATED_PAGES, type RelatedPage } from '~/site/related-index';

const LIMIT = 8;
// Keyed by plain string: the lookup comes from the URL bar, only the link targets need the literals.
const BY_SLUG = new Map<string, RelatedPage>(RELATED_PAGES.map((page) => [page.slug, page]));

// Same theme first. Small themes are topped up from the general trend pool, except tool hubs,
// which link to the other hubs only. The offset is a hash of the slug, so server and client pick
// the same links and each page surfaces a different slice of its theme.
export function relatedPages(pathname: string): RelatedPage[] {
  const slug = pathname.replace(/^\/|\/$/g, '');
  const current = BY_SLUG.get(slug);
  if (!current) return [];
  const sameTheme = RELATED_PAGES.filter((page) => page !== current && page.theme === current.theme);
  const fill =
    current.theme === 'trends' || current.theme === 'tools'
      ? []
      : RELATED_PAGES.filter((page) => page.theme === 'trends');
  let offset = 0;
  for (const char of slug) offset = (offset * 31 + char.charCodeAt(0)) >>> 0;
  const picked = rotate(sameTheme, offset, LIMIT);
  // Top up from the general trend pool only after the page's own theme is exhausted.
  picked.push(...rotate(fill, offset, LIMIT - picked.length));
  return picked;
}

// A deterministic slice of `items` that starts `offset` places in and wraps around.
function rotate(items: readonly RelatedPage[], offset: number, count: number): RelatedPage[] {
  const slice: RelatedPage[] = [];
  for (let index = 0; index < count && index < items.length; index += 1) {
    const page = items[(offset + index) % items.length];
    if (page) slice.push(page);
  }
  return slice;
}

// Rendered inside the footer guides block on every editorial page. Router links, like the curated
// guides below them, so a click stays on the page and the footer re-reads the new pathname.
export function RelatedPages({ pages }: { pages: readonly RelatedPage[] }) {
  return pages.map((page) => (
    <Link key={page.slug} to={`/${page.slug}`}>
      {page.title()}
    </Link>
  ));
}
