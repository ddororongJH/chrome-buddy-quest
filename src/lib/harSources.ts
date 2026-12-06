export interface HarSource {
  id: "jobs" | "bids";
  host: string;
  path: string;
  siteName: string;
  title: string;
  /** Where the list data travels: inside the page document, or in a separate data request. */
  dataIn: "document" | "xhr";
  columns: string[];
  rows: string[][];
  note: string;
}

export const HAR_SOURCES: HarSource[] = [
  {
    id: "jobs", host: "edu-recruit.example", path: "/recruit/list.do", siteName: "교육청 구인구직 (연습용)", title: "채용공고 목록",
    dataIn: "document",
    columns: ["공고명", "근무장소", "고용형태", "마감일자"],
    rows: [
      ["계약제교원(시간강사) 채용 공고(국어)", "가람중학교", "계약직", "2026-12-07"],
      ["초등돌봄교실 특기적성 프로그램 강사 모집", "새솔초등학교", "계약직", "2026-12-14"],
      ["교육공무직원(조리실무사) 대체인력 채용", "한빛고등학교", "기간제", "2026-12-09"],
      ["기간제 교원(중국어) 채용", "누리고등학교", "계약직", "2026-12-11"],
      ["행정실 육아휴직 대체 인력 채용", "푸른유치원", "기간제", "2026-12-10"],
      ["방과후학교 강사(코딩) 모집 공고", "다온초등학교", "위촉", "2026-12-18"],
    ],
    note: "이 사이트는 목록이 페이지 문서(HTML) 안에 들어 있는 유형입니다. 요청 목록에서 '문서' 한 줄에 공고 내용이 모두 담깁니다.",
  },
  {
    id: "bids", host: "edu-bid.example", path: "/bid/list", siteName: "교육기관 입찰공고 (연습용)", title: "입찰공고 목록",
    dataIn: "xhr",
    columns: ["공고명", "수요기관", "추정가격", "입찰마감"],
    rows: [
      ["2027학년도 학교급식 식재료(공산품) 구매", "가람중학교", "48,500,000", "2026-12-12"],
      ["체육관 바닥 보수공사", "한빛고등학교", "132,000,000", "2026-12-15"],
      ["교실 냉난방기 세척 용역", "새솔초등학교", "9,800,000", "2026-12-09"],
      ["2027학년도 통학버스 임차 용역", "누리고등학교", "76,400,000", "2026-12-19"],
      ["정보화기기(노트북) 구매", "다온초등학교", "54,000,000", "2026-12-16"],
    ],
    note: "이 사이트는 화면을 먼저 띄운 뒤 목록 자료만 따로 받아 오는 유형입니다. 'Fetch/XHR' 로 걸러 보면 자료 요청 한 줄이 보입니다.",
  },
];

export const harSourceForHost = (host: string) => HAR_SOURCES.find(s => s.host === host);

export interface HarRequestRow { name: string; url: string; kind: "문서" | "Fetch/XHR" | "스타일시트" | "스크립트" | "이미지"; mime: string; size: number; time: number; body?: string }

const documentHtml = (s: HarSource, withRows: boolean) =>
  `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>${s.title}</title></head><body><h1>${s.title}</h1><table><thead><tr>${s.columns.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${withRows ? s.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("") : ""}</tbody></table></body></html>`;

export function requestsFor(s: HarSource): HarRequestRow[] {
  const base = `https://${s.host}`;
  const doc = documentHtml(s, s.dataIn === "document");
  const rows: HarRequestRow[] = [
    { name: s.path.split("/").pop() || "list", url: base + s.path, kind: "문서", mime: "text/html", size: doc.length, time: 182, body: doc },
    { name: "layout.css", url: base + "/css/layout.css", kind: "스타일시트", mime: "text/css", size: 18432, time: 41 },
    { name: "ui-script.js", url: base + "/js/ui-script.js", kind: "스크립트", mime: "application/javascript", size: 52110, time: 63 },
    { name: "logo.png", url: base + "/images/logo.png", kind: "이미지", mime: "image/png", size: 7288, time: 28 },
  ];
  if (s.dataIn === "xhr") {
    const json = JSON.stringify({ total: s.rows.length, items: s.rows.map(r => Object.fromEntries(s.columns.map((c, i) => [c, r[i]]))) });
    rows.push({ name: "list?page=1", url: base + "/api/bid/list?page=1", kind: "Fetch/XHR", mime: "application/json", size: json.length, time: 96, body: json });
  }
  return rows;
}

/** HAR 1.2 without Cookie, Set-Cookie or Authorization headers, like Chrome's sanitized export. */
export function buildHar(s: HarSource, requests: HarRequestRow[], startedAt = new Date()): string {
  const started = startedAt.toISOString();
  return JSON.stringify({
    log: {
      version: "1.2",
      creator: { name: "WebInspector", version: "537.36" },
      pages: [{ startedDateTime: started, id: "page_1", title: `https://${s.host}${s.path}`, pageTimings: { onContentLoad: 240, onLoad: 410 } }],
      entries: requests.map(r => ({
        pageref: "page_1",
        startedDateTime: started,
        time: r.time,
        request: { method: "GET", url: r.url, httpVersion: "http/2.0", headers: [{ name: "accept-language", value: "ko-KR,ko;q=0.9" }], queryString: [], cookies: [], headersSize: -1, bodySize: 0 },
        response: {
          status: 200, statusText: "", httpVersion: "http/2.0",
          headers: [{ name: "content-type", value: r.mime }], cookies: [],
          content: r.body === undefined ? { size: r.size, mimeType: r.mime } : { size: r.size, mimeType: r.mime, text: r.body },
          redirectURL: "", headersSize: -1, bodySize: -1,
        },
        cache: {},
        timings: { send: 0, wait: r.time - 1, receive: 1 },
      })),
    },
  }, null, 2);
}
