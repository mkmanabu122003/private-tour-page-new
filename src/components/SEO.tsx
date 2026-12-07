import { Helmet } from "react-helmet-async";

interface HreflangEntry {
  lang: string;
  path: string;
}

interface BreadcrumbItem {
  name: string;
  path?: string;
}

interface SEOProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogImageAlt?: string;
  hreflang?: HreflangEntry[];
  breadcrumbs?: BreadcrumbItem[];
  robots?: string;
}

const BASE_URL = "https://tanuki-tabi-travel.com";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;
const DEFAULT_OG_IMAGE_ALT =
  "Manabu, a government-licensed guide, talking with a small tour group in Tokyo";

const removeTrailingSlash = (p: string) =>
  p === "/" ? p : p.replace(/\/+$/, "");

const buildBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    ...(item.path
      ? { name: item.name, item: `${BASE_URL}${removeTrailingSlash(item.path)}` }
      : { name: item.name }),
  })),
});

export const SEO = ({
  title,
  description,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  hreflang,
  breadcrumbs,
  robots,
}: SEOProps) => {
  const canonicalUrl = `${BASE_URL}${removeTrailingSlash(canonicalPath)}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {robots ? <meta name="robots" content={robots} /> : null}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      {/* Dimensions let a platform lay the card out on first scrape, before it
          has fetched the image. Every ogImage passed in must be 1200x630 like
          og-image.jpg, or these values would need to become props too. */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:site_name" content="Tanuki Tabi Travel" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Hreflang */}
      {hreflang?.map((entry) => (
        <link
          key={entry.lang}
          rel="alternate"
          hrefLang={entry.lang}
          href={`${BASE_URL}${removeTrailingSlash(entry.path)}`}
        />
      ))}

      {/* Breadcrumb Schema */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(buildBreadcrumbSchema(breadcrumbs))}
        </script>
      )}
    </Helmet>
  );
};
