import { Link } from "react-router-dom";
import { WawaMascot } from "../components/WawaMascot";
import { categories, type CategoryId } from "../data/categories";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, useSeo } from "../utils/seo";

const IMG = import.meta.env.BASE_URL;

/** 테마별 질문 섹션 — 청월당 스타일 큐레이션 */
const THEME_SECTIONS: { id: CategoryId; title: string }[] = [
  { id: "love", title: "💌 썸, 연애, 재회.." },
  { id: "career", title: "🎓 면접, 이직, 시험.." },
  { id: "mind", title: "☁️ 지금 내 마음 점검" },
  { id: "today", title: "🎴 오늘의 운세" },
];

export function Home() {
  useSeo({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
  });

  return (
    <div className="home">
      <HeroBanner />

      <section className="role-badges" aria-label="천사 와와와 악마 와와의 역할 비교">
        <article className="role-badge role-badge--angel">
          <img
            className="role-badge__img"
            src={`${IMG}images/wawa/angel.webp`}
            alt="천사 와와"
            width={44}
            height={44}
            draggable={false}
          />
          <div className="role-badge__body">
            <span className="role-badge__tag">😇 천사 와와</span>
            <strong className="role-badge__title">강점 · 기회</strong>
            <span className="role-badge__desc">열려 있는 쪽을 먼저 읽어요</span>
          </div>
        </article>

        <article className="role-badge role-badge--demon">
          <img
            className="role-badge__img"
            src={`${IMG}images/wawa/devil.webp`}
            alt="악마 와와"
            width={44}
            height={44}
            draggable={false}
          />
          <div className="role-badge__body">
            <span className="role-badge__tag">😈 악마 와와</span>
            <strong className="role-badge__title">리스크 · 주의점</strong>
            <span className="role-badge__desc">놓치기 쉬운 빈틈을 짚어요</span>
          </div>
        </article>
      </section>

      <div className="home-themes">
        {THEME_SECTIONS.map(({ id, title }) => {
          const category = categories.find((c) => c.id === id);
          if (!category) return null;
          return (
            <section
              key={id}
              className="q-section"
              aria-labelledby={`q-title-${id}`}
            >
              <div className="q-section__head">
                <h2 id={`q-title-${id}`} className="q-section__title">
                  {title}
                </h2>
                <Link to={`/c/${id}`} className="q-section__more">
                  전체 보기 →
                </Link>
              </div>
              <p className="q-section__desc">{category.description}</p>

              <div className="q-grid">
                {category.questions.map((q) => (
                  <Link
                    key={q.id}
                    to={`/reading?cat=${category.id}&q=${q.id}`}
                    className="q-card"
                    title={q.hint}
                  >
                    <span className="q-card__top">
                      <span className="q-card__emoji" aria-hidden="true">
                        {category.emoji}
                      </span>
                      <span className="q-card__arrow" aria-hidden="true">
                        →
                      </span>
                    </span>
                    <strong className="q-card__label">{q.label}</strong>
                    {q.hint && <span className="q-card__hint">{q.hint}</span>}
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="home-guide" aria-labelledby="home-guide-title">
        <h2 id="home-guide-title" className="home-guide__title">
          한 장이면 충분해요, 세 걸음이면 끝.
        </h2>
        <p className="home-guide__sub">
          78장 전체 덱 대신 인생의 큰 흐름을 담은 메이저 22장만 고집했습니다.
        </p>
        <ol className="home-guide__steps">
          {[
            {
              num: "01",
              title: "질문 고르기",
              desc: "위 카드에서 지금 마음에 걸리는 질문을 한 번에 탭해요.",
            },
            {
              num: "02",
              title: "카드 한 장 뽑기",
              desc: "메이저 22장 핵심 덱에서 마음 가는 카드를 골라요.",
            },
            {
              num: "03",
              title: "두 시선으로 읽기",
              desc: "천사 와와의 강점·기회, 악마 와와의 리스크·주의점을 함께 받아요.",
            },
          ].map((step) => (
            <li key={step.num} className="home-guide__step">
              <span className="home-guide__num">{step.num}</span>
              <div>
                <strong className="home-guide__step-title">{step.title}</strong>
                <p className="home-guide__step-desc">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="home-guide__links">
          <Link to="/reading" className="btn btn-primary">
            🔮 바로 리딩 시작하기
          </Link>
          <Link to="/guide" className="btn btn-ghost">
            📖 타로 도감 보기
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ───────────────────────── Hero Banner ───────────────────────── */

function HeroBanner() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div
        className="home-hero__bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${IMG}images/wawa/bg-puppyred.png)`,
        }}
      />
      <div className="home-hero__visual">
        <WawaMascot mode="pair" shadow={false} />
      </div>
      <div className="home-hero__overlay" aria-hidden="true" />

      <div className="home-hero__content">
        <span className="home-hero__badge">
          <span aria-hidden="true">✦</span> 메이저 22장 · 천사 × 악마 양면 리딩
        </span>
        <h1 id="home-hero-title" className="home-hero__title">
          한 장의 카드,
          <br />
          <span className="home-hero__accent home-hero__accent--angel">
            천사
          </span>
          와{" "}
          <span className="home-hero__accent home-hero__accent--demon">
            악마
          </span>
          의 두 시선
        </h1>
        <p className="home-hero__lead">
          질문을 고르고 카드 한 장을 뽑으면, 강점·기회와 리스크·주의점을 한
          번에 읽어 줘요.
        </p>
        <Link to="/reading" className="home-hero__cta">
          와와에게 카드 한 장 받기
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
