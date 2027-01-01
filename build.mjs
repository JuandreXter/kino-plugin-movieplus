import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const artSrc = readFileSync(path.join(ROOT, "art", "art.js"), "utf8");
const objectBody = artSrc.slice(artSrc.indexOf("{"), artSrc.lastIndexOf("}") + 1);
const source = readFileSync(path.join(ROOT, "src", "plugin.js"), "utf8");
const out = source.replace("/*__ART__*/ {}", objectBody);
writeFileSync(path.join(ROOT, "plugin.js"), out);
console.log("plugin.js bytes:", Buffer.byteLength(out));
