/**
 * GitHub Pages SPA 후처리 스크립트
 *
 * GitHub Pages 는 SPA 라우트(/guide, /privacy 등)에 해당하는 파일이 없으면
 * 404.html 을 내려준다. 404 상태로 내려가는 것을 막기 위해 알려진 라우트마다
 * `라우트/index.html` 을 만들고, 각 HTML 의 title·description·canonical·OG 를
 * 해당 페이지에 맞게 채워 넣는다. (JS 실행 전 크롤러/공유 미리보기에도 유효)
 *
 * 실행: npm run build && node scripts/generate-static-routes.mjs
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE = "https://yazii4362.github.io/WAWA_tarot";

const ROUTES = [
  {
    path: "about",
    title: "와와 소개 · 와와타로",
    description:
      "와와타로의 천사 와와(강점·기회)와 악마 와와(리스크·주의점)를 소개합니다. 메이저 아르카나 22장 핵심 덱으로 같은 카드를 두 시선으로 읽는 이유를 확인하세요.",
  },
  {
    path: "guide",
    title: "타로 도감 & 리딩 가이드 · 와와타로",
    description:
      "와와타로 타로 가이드. 메이저 22장 핵심 덱과 천사(강점·기회) × 악마(리스크·주의점) 양면 리딩, 스프레드 고르는 법(원카드·쓰리 카드·러브·파이브 카드), 정방향·역방향 해석 원리, 좋은 질문 작성법, 메이저 아르카나 22장 핵심 키워드와 자주 묻는 질문을 정리했습니다.",
  },
  {
    path: "privacy",
    title: "개인정보처리방침 · 와와타로",
    description:
      "와와타로 개인정보처리방침입니다. 카드 선택과 질문은 브라우저에서만 처리되며 서버에 저장되지 않습니다. Google AdSense·Kakao AdFit 쿠키 안내와 문의처를 확인하세요.",
  },
  {
    path: "terms",
    title: "이용약관 및 면책조항 · 와와타로",
    description:
      "와와타로 이용약관과 면책조항입니다. 타로 리딩은 자기성찰과 엔터테인먼트 목적이며 의료·법률·투자 조언이 아닙니다. 서비스 이용 조건과 지식재산권 안내를 확인하세요.",
  },
  {
    path: "contact",
    title: "문의하기 · 와와타로",
    description:
      "와와타로 문의하기 페이지입니다. 서비스 제휴·광고, 오류 제보, 콘텐츠 의견은 image4362@gmail.com으로 보내 주세요.",
  },
  {
    path: "reading",
    title: "원 카드 타로 리딩 · 와와타로",
    description:
      "오늘 하루 또는 지금 이 순간에 필요한 한 마디. 질문을 고르고 카드를 뽑아 천사와와와 악마와와의 해석을 받아보세요.",
  },
  {
    path: "reading/one-card",
    title: "원 카드 타로 리딩 · 와와타로",
    description:
      "메이저 22장 핵심 덱에서 뽑은 카드 한 장을 천사 와와(강점·기회)와 악마 와와(리스크·주의점)의 두 시선으로 읽어 봅니다.",
  },
  {
    path: "reading/three-card",
    title: "쓰리 카드 타로 리딩 · 와와타로",
    description:
      "과거·현재·미래의 흐름을 세 장의 카드로 비추어 봅니다. 질문을 고르고 카드를 뽑아 천사와와와 악마와와의 해석을 받아보세요.",
  },
  {
    path: "reading/love",
    title: "러브 스프레드 타로 리딩 · 와와타로",
    description:
      "당신의 마음, 상대의 마음, 관계의 흐름을 세 장의 카드로 살펴봅니다. 연애운과 재회가 궁금할 때 와와에게 물어보세요.",
  },
  {
    path: "reading/five-card",
    title: "파이브 카드 타로 리딩 · 와와타로",
    description:
      "현재 상황부터 원인, 조언, 주의할 점, 가능한 결과까지 다섯 각도에서 한 문제를 입체적으로 풀어봅니다.",
  },
  {
    path: "c/love",
    title: "연애 타로 운세 · 와와타로",
    description:
      "그 사람 마음이 궁금할 때, 답이 오기 전에 와와가 먼저 들여다봅니다. 연애 카테고리에서 지금 마음에 걸리는 질문을 골라 카드 한 장을 받아보세요.",
  },
  {
    path: "c/career",
    title: "학교·진로 타로 운세 · 와와타로",
    description:
      "발표·면접·시험·일터 — 결과 앞에서 흔들릴 때 와와가 카드로 잠깐 짚어줍니다. 학교·진로 카테고리의 질문을 골라 타로 리딩을 시작해 보세요.",
  },
  {
    path: "c/mind",
    title: "마음 타로 운세 · 와와타로",
    description:
      "이유 없이 마음이 흔들릴 때. 와와가 카드 한 장 위에 당신의 마음을 비춰봅니다. 지금 나에게 필요한 말을 마음 카테고리에서 확인해 보세요.",
  },
  {
    path: "c/today",
    title: "오늘의 운세 타로 · 와와타로",
    description:
      "특별한 고민이 없어도 괜찮아요. 그냥 오늘이 어떤 날인지 와와에게 한 번 물어봅니다. 오늘의 운세 카테고리에서 하루치 한 마디를 받아보세요.",
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceOrThrow(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`[static-routes] 패턴을 찾지 못했습니다: ${label}`);
  }
  return html.replace(pattern, replacement);
}

function renderRouteHtml(template, { title, description, url, noindex }) {
  let html = template;
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const u = escapeHtml(url);

  html = replaceOrThrow(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`, "title");
  html = replaceOrThrow(
    html,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${d}" />`,
    "meta description"
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}" />`,
    "meta robots"
  );
  html = replaceOrThrow(
    html,
    /<link rel="canonical" href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${u}" />`,
    "canonical"
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${t}" />`,
    "og:title"
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${d}" />`,
    "og:description"
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${u}" />`,
    "og:url"
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${t}" />`,
    "twitter:title"
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${d}" />`,
    "twitter:description"
  );

  return html;
}

const indexFile = join(DIST, "index.html");
if (!existsSync(indexFile)) {
  console.error("[static-routes] dist/index.html 이 없습니다. 먼저 vite build 를 실행하세요.");
  process.exit(1);
}

const template = readFileSync(indexFile, "utf8");

// GitHub Pages 가 디렉터리 라우트를 끝 슬래시 URL로 서빙하므로 canonical 도 맞춘다.
const normalizeUrl = (p) => {
  const clean = String(p).replace(/^\/+|\/+$/g, "");
  return clean === "" ? `${SITE}/` : `${SITE}/${clean}/`;
};

for (const route of ROUTES) {
  const url = normalizeUrl(route.path);
  const html = renderRouteHtml(template, {
    title: route.title,
    description: route.description,
    url,
    noindex: false,
  });
  const outDir = join(DIST, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html, "utf8");
}

// GitHub Pages SPA fallback: 알 수 없는 경로는 404.html 을 내려준다.
const notFoundHtml = renderRouteHtml(template, {
  title: "존재하지 않는 페이지 · 와와타로",
  description:
    "찾으시는 페이지가 없습니다. 와와타로 홈으로 돌아가 타로 리딩을 다시 시작해 보세요.",
  url: `${SITE}/`,
  noindex: true,
});
writeFileSync(join(DIST, "404.html"), notFoundHtml, "utf8");

console.log(
  `[static-routes] ${ROUTES.length}개 라우트의 index.html 과 404.html 을 생성했습니다.`
);
