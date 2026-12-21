import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { WawaMascot } from "../components/WawaMascot";
import { categories, type CategoryId } from "../data/categories";
import { getDailyGuide } from "../data/dailyGuide";
import { getVoice } from "../data/voiceTexts";
import { buildDailyCard, formatStars } from "../utils/dailyCard";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, useSeo } from "../utils/seo";

const IMG = import.meta.env.BASE_URL;

/** 테마별 질문 섹션 — 청월당 스타일 큐레이션 */
const THEME_SECTIONS: { id: CategoryId; title: string }[] = [
  { id: "love", title: "💌 썸, 연애, 재회.." },
  { id: "career", title: "🎓 면접, 이직, 시험.." },
  { id: "mind", title: "☁️ 지금 내 마음 점검" },
  { id: "today", title: "🎴 오늘의 운세" },
];

/** 홈 타로 칼럼 — 방문자가 머물며 읽는 에디토리얼 텍스트 */
const HOME_COLUMNS: {
  num: string;
  title: string;
  paragraphs: string[];
  link?: { to: string; label: string };
}[] = [
  {
    num: "01",
    title: "왜 78장이 아니라 메이저 22장만 쓸까?",
    paragraphs: [
      "타로 덱은 보통 메이저 아르카나 22장과 마이너 아르카나 56장, 모두 78장으로 이루어집니다. 마이너는 일상의 작은 사건과 기분, 사람들 사이의 관계를 세밀하게 그립니다. 와와타로는 그중 인생의 큰 흐름과 중요한 전환을 상징하는 22장만 추려 핵심 덱으로 씁니다.",
      "카드가 적으면 한 장에 담긴 이야기가 길어집니다. 78장 사이에서 얇게 흩어지는 대신, 뽑힌 한 장의 상징과 두 시선을 끝까지 읽어 볼 수 있어요. 처음 타로를 접하는 분도 부담 없이 한 장부터 시작할 수 있고, 같은 카드가 다시 나왔을 때 그때의 의미를 떠올리며 읽을 수 있다는 것도 장점입니다.",
    ],
    link: { to: "/guide", label: "메이저 22장 타로 도감 보기 →" },
  },
  {
    num: "02",
    title: "같은 카드인데 천사와 악마가 정반대로 읽히는 이유",
    paragraphs: [
      "타로 카드는 한 가지 뜻만 가진 표지판이 아닙니다. 예를 들어 전차는 앞으로 나아가는 힘의 카드이지만, 그 힘이 목표를 향한 의지일 수도 있고 속도를 줄이지 못하는 고집일 수도 있습니다. 천사 와와는 같은 카드에서 열려 있는 가능성과 기회를, 악마 와와는 놓치기 쉬운 빈틈과 리스크를 읽습니다.",
      "두 해석은 서로 틀린 말을 하려는 것이 아니라, 한 장을 정면과 옆면에서 함께 보여 주는 방식입니다. 천사 와와의 말은 지금 나를 밀어 주는 힘이 되고, 악마 와와의 말은 시작하기 전에 챙겨야 할 점검표가 됩니다. 어느 쪽을 먼저 볼지는 오늘의 당신이 고릅니다.",
    ],
    link: { to: "/about", label: "와와타로의 두 시선이란? →" },
  },
  {
    num: "03",
    title: "연애·이직 질문을 더 정확하게 뽑는 법",
    paragraphs: [
      "타로가 잘 듣는 질문에는 공통점이 있습니다. '언제 될까', '그 사람은 나를 좋아할까'처럼 결과를 단정해 달라는 질문보다, '지금 내가 무엇을 준비하면 좋을까', '이 관계에서 어떤 태도를 취하면 좋을까'처럼 내가 움직일 수 있는 범위를 묻는 질문이 더 선명한 답을 줍니다.",
      "연애라면 상대의 속마음을 단언하기보다 두 사람 사이의 흐름과 내 태도를 함께 물어보세요. 이직이나 면접이라면 '이 회사에 붙을까'보다 '지금 나에게 가장 보완해야 할 점은 무엇일까'로 바꿔 보세요. 기간과 대상을 좁히는 것도 도움이 됩니다. '이번 면접에서'처럼 상황을 콕 집으면 카드의 메시지가 훨씬 구체적으로 다가옵니다.",
      "질문이 떠오르지 않을 때는 홈이나 카테고리에 준비된 질문 칩 중 마음에 걸리는 것을 하나 눌러도 좋습니다.",
    ],
    link: { to: "/guide#questions", label: "좋은 질문 작성법 더 보기 →" },
  },
];

/** 홈 자주 묻는 질문 — 사이트 이용과 운영 방식 안내 */
const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "와와타로는 어떤 서비스인가요?",
    a: "와와타로는 메이저 아르카나 22장 핵심 덱으로 질문 하나에 카드 한 장을 뽑고, 천사 와와(강점·기회)와 악마 와와(리스크·주의점)의 두 시선으로 읽어 주는 무료 타로 서비스입니다. 원카드·쓰리 카드·러브·파이브 카드 네 가지 스프레드를 제공합니다.",
  },
  {
    q: "오늘의 카드는 어떻게 정해지나요?",
    a: "한국 표준시(KST) 날짜를 기준으로 하루에 한 장씩 정해집니다. 같은 날에는 어느 기기에서 접속해도 같은 카드가 나오고, 날짜가 바뀌면 새 카드와 해설로 바뀝니다. 홈의 '오늘의 와와 카드 심층 읽기'에서 그날 카드의 상징과 작은 실천 팁을 바로 읽을 수 있습니다.",
  },
  {
    q: "같은 카드인데 천사 와와와 악마 와와의 해석이 왜 반대인가요?",
    a: "같은 카드 한 장을 천사 와와는 강점과 기회가 열려 있는 쪽으로, 악마 와와는 리스크와 주의점, 놓치기 쉬운 빈틈으로 읽기 때문입니다. 두 해석은 모두 같은 카드에서 나온 것이며, 어느 쪽이 맞고 틀리다기보다 정반대의 두 시선입니다.",
  },
  {
    q: "역방향 카드가 나오면 안 좋은 건가요?",
    a: "아닙니다. 역방향은 나쁜 운을 뜻하기보다, 카드의 에너지가 막혀 있거나 안쪽으로 향하고 있는 상태를 보여 줍니다. 무엇을 점검하면 좋을지 알려 주는 신호로 읽어 보세요.",
  },
  {
    q: "질문을 꼭 적어야 하나요?",
    a: "아니요. 질문을 비워 두고 카드를 뽑아도 됩니다. 다만 질문을 구체적으로 적을수록 카드의 메시지를 내 상황에 맞게 읽기 쉽습니다. 질문이 떠오르지 않으면 홈이나 카테고리의 추천 질문 중 하나를 골라 보세요.",
  },
  {
    q: "제가 적은 질문이나 리딩 결과는 저장되나요?",
    a: "아니요. 질문과 카드 선택, 리딩 결과는 모두 이용자의 브라우저 안에서만 처리되며 서버에 저장되지 않습니다. 자세한 내용은 개인정보처리방침에서 확인할 수 있습니다.",
  },
  {
    q: "와와타로는 어떻게 운영되나요?",
    a: "개인이 직접 운영하는 무료 서비스이며, 운영 비용은 사이트에 게재되는 광고 수익으로 충당합니다. 광고는 콘텐츠 읽기를 방해하지 않는 위치에만 배치하며, 타로 해석과 광고 내용은 무관합니다.",
  },
];

export function Home() {
  useSeo({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
  });

  // 홈 FAQ 구조화 데이터 (검색엔진용 FAQPage)
  useEffect(() => {
    if (typeof document === "undefined") return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.wawaFaq = "true";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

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

      <TodayDeepReading />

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

      <section
        className="home-columns"
        aria-labelledby="home-columns-title"
      >
        <header className="home-section-head">
          <span className="home-section-head__eyebrow">TAROT COLUMN</span>
          <h2 id="home-columns-title" className="home-section-head__title">
            타로를 조금 더 잘 읽는 법
          </h2>
          <p className="home-section-head__sub">
            카드를 펼치기 전에 읽어 두면 리딩이 한층 선명해지는 이야기들.
          </p>
        </header>

        <div className="home-columns__list">
          {HOME_COLUMNS.map((col) => (
            <article key={col.num} className="home-column">
              <span className="home-column__num" aria-hidden="true">
                {col.num}
              </span>
              <h3 className="home-column__title">{col.title}</h3>
              <div className="home-column__body">
                {col.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {col.link && (
                <Link to={col.link.to} className="home-column__link">
                  {col.link.label}
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="home-faq" aria-labelledby="home-faq-title">
        <header className="home-section-head">
          <span className="home-section-head__eyebrow">FAQ</span>
          <h2 id="home-faq-title" className="home-section-head__title">
            자주 묻는 질문
          </h2>
        </header>
        <div className="faq-list">
          {HOME_FAQ.map((item, i) => (
            <div key={item.q} className="faq-item">
              <h3 className="faq-item__q">
                <span className="faq-item__num">Q{i + 1}.</span>
                {item.q}
              </h3>
              <p className="faq-item__a">{item.a}</p>
            </div>
          ))}
        </div>
        <Link to="/guide#faq" className="home-faq__more">
          타로 도감에서 더 많은 질문과 답 보기 →
        </Link>
      </section>
    </div>
  );
}

/* ───────────────────────── 오늘의 와와 카드 심층 읽기 ───────────────────────── */

function TodayDeepReading() {
  const today = useMemo(() => buildDailyCard(), []);
  const guide = getDailyGuide(today.card.id);
  if (!guide) return null;

  const dateLabel = today.dateKey.replace(
    /^(\d{4})-(\d{2})-(\d{2})$/,
    "$1.$2.$3"
  );
  const practice = today.reversed ? guide.tipRev : guide.tip;
  const angelLine = getVoice(today.card, "angel", today.reversed);
  const demonLine = getVoice(today.card, "demon", today.reversed);

  return (
    <section
      className="daily-read"
      aria-labelledby="daily-read-title"
    >
      <header className="daily-read__head">
        <span className="daily-read__eyebrow">
          🎴 오늘의 와와 카드 심층 읽기
        </span>
        <span className="daily-read__date">
          {dateLabel} · 매일 자정에 새 카드로 바뀝니다
        </span>
      </header>

      <div className="daily-read__hero">
        <div className="daily-read__thumb">
          <img
            src={today.card.image}
            alt={`${today.card.name} (${today.card.nameEn}) 카드`}
            loading="lazy"
            draggable={false}
          />
        </div>
        <div className="daily-read__meta">
          <span className="daily-read__num">
            {String(today.card.number).padStart(2, "0")} · {today.card.nameEn}
          </span>
          <h2 id="daily-read-title" className="daily-read__title">
            {today.card.name}
            {today.reversed && (
              <span className="daily-read__rev"> · 역방향</span>
            )}
          </h2>
          <span
            className="daily-read__stars"
            aria-label={`별점 ${today.stars} / 5`}
          >
            {formatStars(today.stars)}
          </span>
          <div className="daily-read__kw">
            {(today.reversed
              ? today.card.keywordsRev
              : today.card.keywords
            ).map((k) => (
              <span key={k} className="kw">
                #{k}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="daily-read__block">
        <h3 className="daily-read__label">카드 상징</h3>
        <p className="daily-read__text">{guide.symbol}</p>
      </div>

      <div className="daily-read__voices">
        <div className="daily-read__voice daily-read__voice--angel">
          <h3 className="daily-read__label">
            <span aria-hidden="true">😇</span> 천사 와와의 시선
          </h3>
          <p>{angelLine}</p>
        </div>
        <div className="daily-read__voice daily-read__voice--demon">
          <h3 className="daily-read__label">
            <span aria-hidden="true">😈</span> 악마 와와의 시선
          </h3>
          <p>{demonLine}</p>
        </div>
      </div>

      <div className="daily-read__block daily-read__block--tip">
        <h3 className="daily-read__label">
          <span aria-hidden="true">✦</span> 오늘의 작은 실천
        </h3>
        <p className="daily-read__text">{practice}</p>
      </div>

      <div className="daily-read__block">
        <h3 className="daily-read__label">
          <span aria-hidden="true">💭</span> 오늘 스스로에게 던질 질문
        </h3>
        <p className="daily-read__text daily-read__text--prompt">
          “{guide.prompt}”
        </p>
      </div>

      <div className="daily-read__links">
        <Link
          to={`/guide#arcana-${today.card.id}`}
          className="btn btn-ghost"
        >
          도감에서 이 카드 전체 해설 보기
        </Link>
        <Link to="/reading?cat=today" className="btn btn-primary">
          오늘의 운세로 카드 뽑기 →
        </Link>
      </div>
    </section>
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
