import * as fs from "node:fs";
import * as path from "node:path";

// Owner-editable site content (Step 8 CMS spike): exposes content/*.json
// as the `siteContent` global data object. Missing files fall back to empty
// contact / no posts / no photos so the build never fails on absent content.
function readJson(name, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", name), "utf8"));
  } catch {
    return fallback;
  }
}

export default function () {
  return {
    contact: readJson("contact.json", {}),
    posts: readJson("posts.json", []),
    photos: readJson("photos.json", []),
  };
}
