import { Helmet } from 'react-helmet-async';

interface PageMetaProps {
  title: string;
  description: string;
  path?: string; // optional cannon link thing
}

export default function PageMeta({ title, description, path }: PageMetaProps) {
  const siteTitle = 'Solvinno – Revenue Cycle Management';
  const fullTitle = title ? `${title} | Solvinno` : siteTitle;
  const canonicalUrl = path ? `https://cybertrack.com${path}` : undefined;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
    </Helmet>
  );
}