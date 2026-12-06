import { writeFileSync } from "node:fs";
import { QUESTS, QUEST_CATEGORIES, QUEST_LEVELS } from "../src/types/quest";

const NEW = new Set(process.argv.slice(2));
const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md: string[] = [`# 실습 ${QUESTS.length}개 문구 검토용`, "", "고칠 번호와 내용을 알려 주시면 반영합니다. 🆕 는 새로 추가한 실습입니다."];
const html: string[] = [];
let n = 0;
for (const level of QUEST_LEVELS) {
  md.push("", `## ${level.label}`);
  html.push(`<h2>${esc(level.label)}</h2>`);
  for (const cat of QUEST_CATEGORIES.filter(c => c.level === level.level)) {
    const quests = QUESTS.filter(q => q.category === cat.id);
    if (!quests.length) continue;
    md.push("", `### ${cat.label}`, "", "| 번호 | 제목 | 설명 | 지시문 | 자세한 순서 | 도움말 |", "|---|---|---|---|---|---|");
    html.push(`<h3>${esc(cat.label)}</h3><div class="wrap"><table><thead><tr><th>번호</th><th>제목</th><th>설명</th><th>지시문</th><th>자세한 순서</th><th>도움말</th></tr></thead><tbody>`);
    for (const q of quests) {
      n += 1;
      const cells = [String(n), (NEW.has(q.id) ? "🆕 " : "") + q.title, q.description, q.instruction, (q.steps ?? []).map((s, i) => `${i + 1}. ${s}`).join(" "), q.hint ?? ""];
      md.push(`| ${cells.map(c => c.split("|").join("/")).join(" | ")} |`);
      html.push(`<tr class="${NEW.has(q.id) ? "new" : ""}">${cells.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`);
    }
    html.push("</tbody></table></div>");
  }
}
const page = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>실습 문구 검토</title><style>
:root{color-scheme:light dark;--bg:#fafaf8;--fg:#1c1c1a;--mut:#6b6b66;--line:#dcdcd6;--head:#f0efea;--acc:#1f5fbf;--new:#fff6d6}
@media(prefers-color-scheme:dark){:root{--bg:#161615;--fg:#ecebe6;--mut:#a3a29b;--line:#34342f;--head:#22221f;--acc:#8ab4f8;--new:#3a3312}}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 "Malgun Gothic","Apple SD Gothic Neo",sans-serif}
main{max-width:1100px;margin:0 auto;padding:32px 20px 64px}
h1{font-size:26px;margin:0 0 4px}p.sub{color:var(--mut);margin:0 0 24px}
h2{font-size:20px;margin:36px 0 4px;color:var(--acc)}h3{font-size:16px;margin:20px 0 8px}
.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:760px;font-size:14.5px}
th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
th{background:var(--head);white-space:nowrap}td:first-child{text-align:center;color:var(--mut);width:40px}td:nth-child(2){font-weight:600;width:18%}td:nth-child(3){width:26%}
tr.new td{background:var(--new)}
</style></head><body><main><h1>실습 ${QUESTS.length}개 문구 검토</h1><p class="sub">40~60대 성인 대상 문구입니다. 🆕 표시와 노란 줄은 새로 추가한 실습입니다. 고칠 번호와 내용을 알려 주시면 반영합니다.</p>${html.join("")}</main></body></html>`;
writeFileSync("docs/실습_문구검토.md", md.join("\n") + "\n", "utf8");
writeFileSync("docs/실습_문구검토.html", page, "utf8");
console.log(QUESTS.length);
