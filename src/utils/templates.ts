import { readFileSync } from "node:fs";
import path from "node:path";

const templatesDir = path.join(__dirname, "../templates");

export const templateOverview = readFileSync(
  path.join(templatesDir, "template-overview.html"),
  "utf-8"
);

export const templateCard = readFileSync(
  path.join(templatesDir, "template-card.html"),
  "utf-8"
);

export const templateProduct = readFileSync(
  path.join(templatesDir, "product.html"),
  "utf-8"
);
