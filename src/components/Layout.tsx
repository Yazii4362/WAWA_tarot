import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { WawaLogoMark } from "./WawaLogoMark";
import { categories } from "../data/categories";

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 라우트 변경 시 모바일 메뉴 닫기
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <div className="app-shell">
      <div className="app-bg" aria-hidden="true">
        <div
          className="app-bg__pixels"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL}images/wawa/bg-puppyred.png)`,
          }}
        />
        <div className="app-bg__glow" />
      </div>

      <header className={`app-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="app-header__inner">
          <Link to="/" className="brand" aria-label="와와타로 홈으로">
            <WawaLogoMark className="brand__mark" size={40} />
            <span className="brand__title">WAWA TAROT</span>
          </Link>

          <button
            type="button"
            className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`nav ${menuOpen ? "is-open" : ""}`}
            aria-label="메인 메뉴"
          >
            {categories.map((c) => (
              <NavLink
                key={c.id}
                to={`/c/${c.id}`}
                className={`nav__link nav__link--${c.accent}`}
              >
                <span className="nav__emoji" aria-hidden="true">
                  {c.emoji}
                </span>
                <span className="nav__text">{c.name}</span>
              </NavLink>
            ))}
            <NavLink to="/guide" className="nav__link nav__link--guide">
              <span className="nav__emoji" aria-hidden="true">
                📖
              </span>
              <span className="nav__text">타로 가이드</span>
            </NavLink>
            <NavLink to="/about" className="nav__link nav__link--about">
              <span className="nav__emoji" aria-hidden="true">
                ❔
              </span>
              <span className="nav__text">와와는?</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="app-footer">
        <nav className="app-footer__links" aria-label="사이트 안내">
          <Link to="/guide">타로 가이드</Link>
          <Link to="/about">와와 소개</Link>
          <Link to="/privacy">개인정보처리방침</Link>
          <Link to="/terms">이용약관</Link>
          <Link to="/contact">문의하기</Link>
        </nav>
        <p>
          WAWATAROT · 한 장의 카드, 천사와 악마의 두 시선 · ⓒ{" "}
          {new Date().getFullYear()}
        </p>
        <p style={{ fontSize: "var(--fs-xs)", opacity: 0.7, marginTop: 4 }}>
          ※ 와와는 점쟁이가 아닙니다. 카드를 읽을 뿐입니다.
        </p>
      </footer>
    </div>
  );
}
