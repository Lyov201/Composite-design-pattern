import { readFileSync } from "node:fs";
import { join } from "node:path";

export type ContentSection = {
  id: string;
  title: string;
  body: string;
};

export type MarkdownDocument = {
  title: string;
  sections: ContentSection[];
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[`~!@#$%^&*()+=,.?/\\:;"'|[\]{}<>]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function parseSectionBlocks(content: string): ContentSection[] {
  const chunks = content.split(/\n(?=##\s+)/g).filter(Boolean);

  return chunks.map((chunk) => {
    const lines = chunk.trim().split("\n");
    const first = lines[0] ?? "";
    const title = first.replace(/^##\s+/, "").trim();
    const body = lines.slice(1).join("\n").trim();

    return {
      id: slugify(title),
      title,
      body
    };
  });
}

export function readCompositeMarkdown(): MarkdownDocument {
  const filePath = join(process.cwd(), "composite_pattern_armenian (1).md");
  const raw = readFileSync(filePath, "utf8").trim();
  const lines = raw.split("\n");
  const title = lines[0]?.replace(/^#\s+/, "").trim() ?? "Composite Pattern";
  const body = lines.slice(1).join("\n").trim();
  const sections = parseSectionBlocks(body);

  return { title, sections };
}
