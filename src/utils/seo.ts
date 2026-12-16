import { useEffect } from "react";

/** 서비스의 배포 기준 URL (GitHub Pages 서브패스 포함, 끝 슬래시 없음) */
export const SITE_URL = "https://yazii4362.github.io/WAWA_tarot";
export const SITE_NAME = "와와타로";
export const DEFAULT_TITLE = "와와타로 · 한 장의 카드, 천사와 악마의 두 시선";
export const DEFAULT_DESCRIPTION =
  "와와타로 — 메이저 22장 핵심 덱으로 한 장의 카드를 천사 와와(강점·기회)와 악마 와와(리스크·주의점)의 두 시선으로 읽어 주는 타로 리딩.";

export interface SeoOptions {
  /** 브라우저 탭 제목 (문자열 그대로 사용) */
  title: string;
  /** 메타 description 내용 */
  description: string;
  /** 루트 기준 경로 (예: "/", "/guide"). 생략하면 현재 pathname 사용 */
  path?: string;
  /** 검색 노출 여부. 기본 인덱스 허용 */
  noindex?: boolean;
}

/**
 * 경로를 canonical 절대 URL로 변환한다.
 * GitHub Pages 가 디렉터리 라우트(/guide → /guide/)로 리다이렉트하므로
 * 루트를 제외한 경로는 끝 슬래시를 붙여 실제 서빙 URL과 맞춘다.
 */
export function canonicalUrl(path?: string): string {
  let clean = (path ?? "/").split("#")[0].split("?")[0].trim();
  if (!clean.startsWith("/")) clean = `/${clean}`;
  clean = clean.replace(/\/+$/, "");
  return clean === "" ? `${SITE_URL}/` : `${SITE_URL}${clean}/`;
}

function upsertMeta(
  attr: "name" | "property",
  key: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function applySeo({
  title,
  description,
  path,
  noindex,
}: SeoOptions): void {
  if (typeof document === "undefined") return;

  const url = canonicalUrl(path ?? window.location.pathname);

  document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", url);
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertCanonical(url);
}

/**
 * 라우트별 SEO 메타데이터를 갱신하는 훅.
 *
 * document.title, <meta name="description">, Open Graph, Twitter, canonical 을
 * 페이지마다 한 번에 맞춘다. 각 페이지 컴포넌트의 최상단에서 호출한다.
 */
export function useSeo(options: SeoOptions): void {
  const { title, description, path, noindex } = options;

  useEffect(() => {
    applySeo({ title, description, path, noindex });
  }, [title, description, path, noindex]);
}
