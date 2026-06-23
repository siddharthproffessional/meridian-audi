import { Helmet } from 'react-helmet-async';

/**
 * Small SEO head component. Renders per-page <title> and meta description,
 * plus sensible Open Graph defaults. Usage:
 *   <Seo title="Inventory" description="..." />
 * Title is suffixed with the dealership name automatically.
 */
const SITE_NAME = 'Meridian Audi';

export default function Seo({ title, description, image }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Luxury Audi Dealership in Seattle, WA`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
