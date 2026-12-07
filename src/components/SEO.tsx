import { Helmet } from "react-helmet-async";

interface Props { title: string; description: string; path?: string; noindex?: boolean; }
export default function SEO({ title, description, path = "/", noindex = false }: Props) {
  const url = `${window.location.origin}${path}`;
  const fullTitle = `${title} | Centro Médico Vida`;
  return <Helmet>
    <title>{fullTitle}</title>
    <meta name="description" content={description} />
    <meta name="author" content="Centro Médico Vida" />
    <meta name="robots" content={noindex ? "noindex,nofollow" : "index,follow"} />
    <link rel="canonical" href={url} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Centro Médico Vida" />
    <meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={`${window.location.origin}/medical-logo.svg`} />
    <meta property="og:locale" content="es_BO" />
  </Helmet>;
}
