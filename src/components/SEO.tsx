import { useLocation } from "react-router-dom";
import { Head } from "vite-react-ssg";
import seoData from "../seo-data.json";

const SITE_URL = "https://asquarestudios.com";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

type Meta = { title: string; description: string };

export default function Seo() {
  const { pathname } = useLocation();
  const route = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const meta = (seoData as Record<string, Meta>)[route];
  if (!meta) return null; // project and blog detail pages have no entry here

  const url = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}/`;

  return (
    <Head>
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={OG_IMAGE} />
    </Head>
  );
}
