import fs from "fs";
import path from "path";

const dist = "dist";
const baseHtml = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");

const seoData = JSON.parse(fs.readFileSync("src/seo-data.json", "utf8"));

const SITE_URL = "https://asquarestudios.com";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function addPageMetadata(html, route) {
  const metadata = seoData[route];

  if (!metadata) {
    throw new Error(`Missing SEO metadata for route: ${route}`);
  }

  const canonical = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}/`;

  // Remove generic or previously defined metadata.
  let updatedHtml = html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/gi, "")
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, "")
    .replace(
      /<meta\b(?=[^>]*\bproperty=["']og:(title|description|type|url|image)["'])[^>]*>/gi,
      "",
    )
    .replace(
      /<meta\b(?=[^>]*\bname=["']twitter:(card|title|description|image)["'])[^>]*>/gi,
      "",
    );

  const title = escapeAttribute(metadata.title);
  const description = escapeAttribute(metadata.description);
  const canonicalUrl = escapeAttribute(canonical);

  const tags = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${OG_IMAGE}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
  `;

  return updatedHtml.replace("</head>", `${tags}\n</head>`);
}

const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
  match[1].trim(),
);

if (urls.length === 0) {
  throw new Error("No URLs found in sitemap.xml");
}

const generatedRoutes = new Set();

for (const url of urls) {
  const parsedUrl = new URL(url);

  if (parsedUrl.origin !== SITE_URL) {
    throw new Error(`Unexpected sitemap URL: ${url}`);
  }

  const route =
    parsedUrl.pathname === "/" ? "/" : parsedUrl.pathname.replace(/\/+$/, "");

  if (generatedRoutes.has(route)) {
    throw new Error(`Duplicate sitemap route: ${route}`);
  }

  generatedRoutes.add(route);

  const pageHtml = addPageMetadata(baseHtml, route);

  const outputFile =
    route === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, route.slice(1), "index.html");

  fs.mkdirSync(path.dirname(outputFile), {
    recursive: true,
  });

  fs.writeFileSync(outputFile, pageHtml, "utf8");

  console.log(`Generated: ${route}`);
}

// Check that every configured URL is present in the sitemap.
for (const route of Object.keys(seoData)) {
  if (!generatedRoutes.has(route)) {
    throw new Error(`SEO route missing from sitemap.xml: ${route}`);
  }
}

// Keep a genuine 404 response without indexing it.
const notFoundHtml = baseHtml
  .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
  .replace(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/gi, "")
  .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, "")
  .replace(
    "</head>",
    `
      <title>Page Not Found | A Square Studio</title>
      <meta name="robots" content="noindex, follow" />
    </head>`,
  );

fs.writeFileSync(path.join(dist, "404.html"), notFoundHtml, "utf8");

console.log(
  `Successfully generated metadata for ${generatedRoutes.size} routes.`,
);
