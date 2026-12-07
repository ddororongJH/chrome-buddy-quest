import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { PracticeFile } from "@/lib/browserPractice";

export interface TreeVirtualFolder { name: string; parent: string; children: { id?: string; name: string }[] }

interface FolderTreeProps {
  files: PracticeFile[];
  virtual: Record<string, TreeVirtualFolder>;
  path: string;
  /** `from` is the tree parent, so a tree click counts as entering from the folder above. */
  onOpen: (id: string, from: string) => void;
}

// Real top-level practice folders hang off "root" in storage but live under the user folder on disk.
const USER_HOME = "c-userhome";

const FolderTree = ({ files, virtual, path, onOpen }: FolderTreeProps) => {
  const folderById = new Map(files.filter(f => f.kind === "folder" && !f.deleted).map(f => [f.id, f]));
  const name = (id: string) => (id === "root" ? "내 PC" : virtual[id]?.name ?? folderById.get(id)?.name ?? id);
  const children = (id: string): string[] => {
    if (id === "root") return ["c"];
    if (virtual[id]) return virtual[id].children.flatMap(c => (c.id && (virtual[c.id] || folderById.has(c.id)) ? [c.id] : []));
    return files.filter(f => f.kind === "folder" && !f.deleted && f.parent === id).sort((a, b) => a.name.localeCompare(b.name, "ko", { numeric: true })).map(f => f.id);
  };
  const ancestors = (id: string): string[] => {
    const trail: string[] = [];
    let cur = id;
    const seen = new Set<string>();
    while (cur !== "root" && !seen.has(cur)) {
      seen.add(cur);
      const parent = virtual[cur]?.parent ?? folderById.get(cur)?.parent;
      if (parent === undefined) return [];
      cur = parent === "root" && !virtual[cur] ? USER_HOME : parent;
      trail.unshift(cur);
    }
    return trail;
  };

  const [open, setOpen] = useState<Set<string>>(() => new Set(["root", ...ancestors(path), path]));
  const trail = [...ancestors(path), path].join("|");
  useEffect(() => {
    setOpen(prev => { const next = new Set(prev); trail.split("|").forEach(id => next.add(id)); return next; });
  }, [trail]);

  const toggle = (id: string) => setOpen(prev => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });

  const node = (id: string, parent: string, depth: number, seen: Set<string>): JSX.Element | null => {
    if (seen.has(id)) return null;
    const nextSeen = new Set(seen).add(id);
    const kids = children(id);
    const expanded = open.has(id);
    const current = path === id;
    return (
      <li key={id} role="treeitem" aria-expanded={kids.length ? expanded : undefined} aria-selected={current}>
        <div className={"flex items-center rounded " + (current ? "bg-blue-100" : "hover:bg-slate-100")} style={{ paddingLeft: depth * 10 }}>
          {kids.length ? (
            <button type="button" aria-label={`${name(id)} ${expanded ? "접기" : "펼치기"}`} onClick={() => toggle(id)} className="grid h-8 w-6 shrink-0 place-items-center text-slate-500">
              <ChevronRight size={14} className={expanded ? "rotate-90 transition-transform" : "transition-transform"} aria-hidden="true" />
            </button>
          ) : <span className="w-6 shrink-0" />}
          <span
            role="link"
            tabIndex={0}
            title={name(id)}
            onClick={() => { onOpen(id, parent); if (kids.length) setOpen(prev => new Set(prev).add(id)); }}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(id, parent); } }}
            className="min-w-0 flex-1 cursor-pointer truncate py-2 pr-1"
          >{name(id)}</span>
        </div>
        {kids.length > 0 && expanded && <ul role="group">{kids.map(k => node(k, id, depth + 1, nextSeen))}</ul>}
      </li>
    );
  };

  return (
    <div className="explorer-tree mt-3 border-t pt-2">
      <p className="px-1 pb-1 text-[11px] font-semibold text-slate-500">폴더 트리</p>
      <ul role="tree" aria-label="폴더 트리">{node("root", "root", 0, new Set())}</ul>
    </div>
  );
};

export default FolderTree;
