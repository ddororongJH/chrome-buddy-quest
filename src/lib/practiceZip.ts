import type { PracticeFile } from "./browserPractice";

export type ZipEntry = { name: string; kind: "file" | "folder"; content?: string; children?: ZipEntry[] };

// Kept inside `content` so the stored file schema and its sanitizer stay unchanged.
export const ZIP_PREFIX = "ZIP:";

export const isZip = (f: Pick<PracticeFile, "kind" | "name">) => f.kind === "file" && /\.zip$/i.test(f.name);

export const zipBaseName = (name: string) => { const dot = name.lastIndexOf("."); return dot > 0 ? name.slice(0, dot) : name; };

export const packZip = (entries: ZipEntry[]) => ZIP_PREFIX + JSON.stringify(entries);

const clean = (value: unknown, depth: number): ZipEntry[] => {
  if (!Array.isArray(value) || depth > 20) return [];
  return value.flatMap((e): ZipEntry[] => {
    if (!e || typeof e.name !== "string" || !e.name) return [];
    if (e.kind === "folder") return [{ name: e.name, kind: "folder", children: clean(e.children, depth + 1) }];
    if (e.kind === "file") return [{ name: e.name, kind: "file", content: typeof e.content === "string" ? e.content : "" }];
    return [];
  });
};

export const readZip = (f: Pick<PracticeFile, "content">): ZipEntry[] => {
  const raw = f.content || "";
  if (!raw.startsWith(ZIP_PREFIX)) return [];
  try { return clean(JSON.parse(raw.slice(ZIP_PREFIX.length)), 0); } catch { return []; }
};
