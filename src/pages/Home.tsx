import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { WawaMascot } from "../components/WawaMascot";
import {
  categories,
  type CategoryId,
} from "../data/categories";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, useSeo } from "../utils/seo";

/**
 * Home — 와와타로 랜딩 (퍼피레드 · Y2K 윈도우 에디션)
 *  ┌ Hero          : 배지 + 마스코트 + 두 시선 헤드라인 + CTA
 *  ├ VoicePreview  : 😇 천사 와와(강점·기회) vs 😈 악마 와와(리스크·주의점) 2열 프리뷰
 *  ├ QuestionPicker: 카테고리 탭 → 구체적인 케이스별 질문 칩 → /reading 직행
 *  └ FlowStrip     : 메이저 22장 핵심 덱으로 읽는 3단계 안내
 */
export function Home() {
  useSeo({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
  });

  return (
    <div className="home">
      <HeroSection />
      <VoicePreviewSection />
      <QuestionPickerSection />
      <FlowSection />
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function HeroSection() {
  return (
    <section className="home-hero">
      <motion.span
        className="home-hero__badge"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <span className="home-hero__badge-spark" aria-hidden="true">
          ✦
        </span>
        메이저 22장 핵심 덱 · 천사 × 악마 양면 리딩
      </motion.span>

      <motion.div
        className="home-hero__mascot"
        initial={{ opacity: 0, y: 26, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.08, ease: "easeOut" }}
      >
        <span className="home-hero__halo" aria-hidden="true" />
        <motion.div
          className="home-hero__mascot-inner"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <WawaMascot mode="pair" />
        </motion.div>
      </motion.div>

      <motion.div
        className="home-hero__copy"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
      >
        <h1 className="home-hero__title">
          한 장의 카드,{" "}
          <br />
          천사와 악마의 두 시선.
        </h1>
        <p className="home-hero__lead">
          천사 와와는 강점과 기회를, 악마 와와는 리스크와 빈틈을 짚어 줍니다.
          <br className="home-hero__lead-break" /> 78장 대신 핵심 메이저 22장으로
          더 선명하게 읽어요.
        </p>
      </motion.div>

      <motion.div
        className="home-hero__cta"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.34, ease: "easeOut" }}
      >
        <Link to="/reading" className="btn btn-primary btn-lg">
          🐕 와와에게 카드 한 장 받기
        </Link>
        <span className="home-hero__cta-note">
          질문 없이도 바로 카드를 뽑을 수 있어요
        </span>
      </motion.div>
    </section>
  );
}

/* ───────────────────── Voice preview ───────────────────── */

function VoicePreviewSection() {
  return (
    <section
      className="voice-preview"
      aria-label="천사 와와와 악마 와와의 역할 비교"
    >
      <motion.article
        className="voice-card voice-card--angel y2k-window"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="y2k-window__bar y2k-window__bar--angel">
          <span className="y2k-window__app" aria-hidden="true">
            😇
          </span>
          <span className="y2k-window__name">angel_wawa.exe</span>
          <span className="y2k-window__controls" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="voice-card__body">
          <div className="voice-card__top">
            <div className="voice-card__avatar voice-card__avatar--angel">
              <WawaMascot mode="angel" shadow={false} />
            </div>
            <div className="voice-card__heading">
              <span className="voice-card__role">😇 강점·기회 중심</span>
              <h2 className="voice-card__title">천사 와와</h2>
            </div>
          </div>
          <p className="voice-card__desc">
            같은 카드에서 <strong>강점과 기회</strong>, 지금 열려 있는 쪽을 먼저
            읽어 줍니다.
          </p>
          <p className="voice-card__quote">
            “아직 완전히 끝난 인연처럼 보이지는 않습니다.”
          </p>
        </div>
      </motion.article>

      <motion.article
        className="voice-card voice-card--demon y2k-window"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
      >
        <div className="y2k-window__bar y2k-window__bar--demon">
          <span className="y2k-window__app" aria-hidden="true">
            😈
          </span>
          <span className="y2k-window__name">devil_wawa.exe</span>
          <span className="y2k-window__controls" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="voice-card__body">
          <div className="voice-card__top">
            <div className="voice-card__avatar voice-card__avatar--demon">
              <WawaMascot mode="demon" shadow={false} />
            </div>
            <div className="voice-card__heading">
              <span className="voice-card__role">😈 리스크·주의점 중심</span>
              <h2 className="voice-card__title">악마 와와</h2>
            </div>
          </div>
          <p className="voice-card__desc">
            같은 카드에서 <strong>리스크와 빈틈</strong>, 놓치기 쉬운 주의점을
            짚어 줍니다.
          </p>
          <p className="voice-card__quote">
            “끝나지 않은 감정과 끝나지 않은 관계는 다른 이야기입니다.”
          </p>
        </div>
      </motion.article>
    </section>
  );
}

/* ───────────────────── Question picker ───────────────────── */

function QuestionPickerSection() {
  const [activeId, setActiveId] = useState<CategoryId>("love");
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <motion.section
      className="home-picker y2k-window"
      aria-labelledby="home-picker-title"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="y2k-window__bar">
        <span className="y2k-window__app" aria-hidden="true">
          🐕
        </span>
        <span className="y2k-window__name">wawa_question.exe</span>
        <span className="y2k-window__controls" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="home-picker__body">
        <header className="home-sec-head">
          <span className="home-sec-head__eyebrow">Ask Wawa</span>
          <h2 id="home-picker-title" className="home-sec-head__title">
            고민에 맞는 질문을 <span>한 번에</span> 골라보세요
          </h2>
          <p className="home-sec-head__sub">
            카테고리를 고르면 바로 질문이 펼쳐져요. 누르는 즉시 원카드
            리딩으로 이어집니다.
          </p>
        </header>

        <div
          className="home-picker__tabs"
          role="tablist"
          aria-label="고민 카테고리"
        >
          {categories.map((c) => {
            const selected = c.id === active.id;
            return (
              <button
                key={c.id}
                id={`home-tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`home-panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                className={`home-picker__tab home-picker__tab--${c.accent} ${
                  selected ? "is-active" : ""
                }`}
                onClick={() => setActiveId(c.id)}
              >
                <span className="home-picker__tab-emoji" aria-hidden="true">
                  {c.emoji}
                </span>
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            id={`home-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`home-tab-${active.id}`}
            className={`home-picker__panel home-picker__panel--${active.accent}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <p className="home-picker__desc">{active.description}</p>

            <div className="home-question-grid">
              {active.questions.map((q, i) => (
                <Link
                  key={q.id}
                  to={`/reading?cat=${active.id}&q=${q.id}`}
                  className="home-question"
                >
                  <span className="home-question__index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="home-question__body">
                    <strong className="home-question__label">{q.label}</strong>
                    {q.hint && (
                      <span className="home-question__hint">{q.hint}</span>
                    )}
                  </span>
                  <span className="home-question__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <div className="home-picker__foot">
              <span className="home-picker__foot-note">
                🎴 메이저 22장 핵심 덱에서 카드 한 장을 뽑아요
              </span>
              <Link to={`/c/${active.id}`} className="home-picker__more">
                {active.name} 카테고리 페이지 보기 →
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

/* ───────────────────────── Flow ───────────────────────── */

const FLOW_STEPS = [
  {
    num: "01",
    emoji: "💬",
    title: "질문 고르기",
    desc: "위 탭에서 고민에 맞는 질문을 한 번에 탭해요.",
  },
  {
    num: "02",
    emoji: "🎴",
    title: "카드 한 장 뽑기",
    desc: "메이저 22장 핵심 덱에서 마음 가는 카드를 골라요.",
  },
  {
    num: "03",
    emoji: "😇😈",
    title: "두 시선으로 읽기",
    desc: "천사 와와의 강점·기회, 악마 와와의 리스크·주의점을 함께 받아요.",
  },
];

function FlowSection() {
  return (
    <motion.section
      className="home-flow y2k-window"
      aria-labelledby="home-flow-title"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="y2k-window__bar">
        <span className="y2k-window__app" aria-hidden="true">
          📖
        </span>
        <span className="y2k-window__name">how_to_wawa.exe</span>
        <span className="y2k-window__controls" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="home-flow__body">
        <div className="home-flow__head">
          <h2 id="home-flow-title" className="home-flow__title">
            한 장이면 충분해요, <span>세 걸음이면 끝.</span>
          </h2>
          <p className="home-flow__sub">
            78장 전체 덱 대신 인생의 큰 흐름을 담은 메이저 22장만 고집했습니다.
          </p>
        </div>

        <ol className="home-flow__steps">
          {FLOW_STEPS.map((step) => (
            <li key={step.num} className="home-flow__step">
              <span className="home-flow__num">{step.num}</span>
              <span className="home-flow__emoji" aria-hidden="true">
                {step.emoji}
              </span>
              <h3 className="home-flow__step-title">{step.title}</h3>
              <p className="home-flow__step-desc">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="home-flow__links">
          <Link to="/about" className="btn btn-ghost">
            와와 소개 보기
          </Link>
          <Link to="/guide" className="btn btn-ghost">
            타로 가이드 보기
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
