import fs from "fs";
import path from "path";

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return e.name === "index.html" ? [p] : [];
  });
}

for (const file of walk("dist")) {
  const html = fs.readFileSync(file, "utf8");
  const title = decode(
    (html.match(/<title[^>]*>([^<]*)<\/title>/) || [])[1] || "",
  );
  const desc = decode(
    (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) ||
      [])[1] || "",
  );
  const flags = [];
  if (title.length > 60) flags.push("TITLE TOO LONG");
  if (desc.length > 160) flags.push("DESC TOO LONG");
  if (desc.length < 70) flags.push("DESC TOO SHORT");
  console.log(
    file,
    `title=${title.length}`,
    `desc=${desc.length}`,
    flags.join(" "),
  );
}
