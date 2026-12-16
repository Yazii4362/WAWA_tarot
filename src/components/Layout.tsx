import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { WawaLogoMark } from "./WawaLogoMark";

/** 상단 가로 카테고리 탭 */
const CATEGORY_TABS = [
  { id: "all", label: "전체", to: "/" },
  { id: "love", label: "연애", to: "/c/love" },
  { id: "career", label: "진로", to: "/c/career" },
  { id: "mind", label: "마음", to: "/c/mind" },
  { id: "today", label: "오늘의 운세", to: "/c/today" },
] as const;

/** 하단 플로팅 탭바 — 4개 핵심 메뉴 */
const BOTTOM_TABS = [
  { to: "/", emoji: "🏠", label: "홈", end: true },
  { to: "/reading", emoji: "🔮", label: "리딩", end: false },
  { to: "/c/today", emoji: "🎴", label: "오늘의 운세", end: false },
  { to: "/guide", emoji: "📖", label: "도감", end: false },
] as const;

export function Layout() {
  const location = useLocation();

  // 라우트 변경 시 최상단으로 (해시 앵커 이동은 페이지에서 처리)
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // 현재 경로에 맞는 카테고리 탭 활성화
  const activeCategory = (() => {
    if (location.pathname.startsWith("/c/")) {
      return location.pathname.split("/")[2] ?? "all";
    }
    if (location.pathname === "/") return "all";
    if (location.pathname.startsWith("/reading")) {
      const cat = new URLSearchParams(location.search).get("cat");
      return cat ?? "";
    }
    return "";
  })();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <Link to="/" className="brand" aria-label="와와타로 홈으로">
            <WawaLogoMark className="brand__mark" size={30} />
            <span className="brand__title">WAWA TAROT</span>
          </Link>

          <nav className="header-links" aria-label="사이트 안내">
            <NavLink to="/guide" className="header-link">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                <path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20" />
              </svg>
              <span>도감</span>
            </NavLink>
            <NavLink to="/about" className="header-link">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5" />
                <path d="M12 7.5h.01" />
              </svg>
              <span>소개</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <nav className="cat-tabs" aria-label="카테고리">
        <div className="cat-tabs__inner">
          {CATEGORY_TABS.map((tab) => (
            <Link
              key={tab.id}
              to={tab.to}
              className={`cat-tabs__link ${
                activeCategory === tab.id ? "is-active" : ""
              }`}
              aria-current={activeCategory === tab.id ? "page" : undefined}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </nav>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <nav className="app-footer__links" aria-label="사이트 안내">
          <Link to="/reading">리딩하기</Link>
          <Link to="/guide">타로 도감</Link>
          <Link to="/about">와와 소개</Link>
          <Link to="/privacy">개인정보처리방침</Link>
          <Link to="/terms">이용약관</Link>
          <Link to="/contact">문의하기</Link>
        </nav>
        <p className="app-footer__copy">
          WAWATAROT · 한 장의 카드, 천사와 악마의 두 시선 · ⓒ{" "}
          {new Date().getFullYear()}
        </p>
        <p className="app-footer__note">
          ※ 와와는 점쟁이가 아닙니다. 카드를 읽을 뿐입니다.
        </p>
      </footer>

      <nav className="tabbar" aria-label="하단 탭">
        {BOTTOM_TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `tabbar__item ${isActive ? "is-active" : ""}`
            }
          >
            <span className="tabbar__icon" aria-hidden="true">
              {tab.emoji}
            </span>
            <span className="tabbar__label">{tab.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
