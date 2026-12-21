import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { WawaMascot } from "../components/WawaMascot";
import { useSeo } from "../utils/seo";

/** 운영 현황 — 매체가 어떤 상태로 꾸준히 관리되고 있는지 한눈에 보여 준다 */
const OPERATION_FACTS: { label: string; value: string }[] = [
  { label: "서비스명", value: "와와타로 (WAWA TAROT)" },
  { label: "공개일", value: "2026. 12. 16" },
  { label: "최근 업데이트", value: "2026. 12. 21" },
  {
    label: "운영 형태",
    value: "개인 운영 · 무료 서비스 (광고 수익으로 운영)",
  },
  {
    label: "제공 콘텐츠",
    value:
      "메이저 아르카나 22장 타로 도감, 오늘의 카드 심층 읽기, 타로 칼럼·FAQ, 스프레드 4종",
  },
  {
    label: "운영 원칙",
    value: "읽기를 방해하지 않는 위치에만 광고 배치 · 질문/리딩 결과 서버 미저장",
  },
];

/** 최근 업데이트 이력 — 날짜 역순 */
const UPDATE_LOG: { date: string; title: string; desc: string }[] = [
  {
    date: "2026. 12. 21",
    title: "오늘의 카드 심층 읽기 · 타로 칼럼 · FAQ 공개",
    desc: "홈에 매일 바뀌는 메이저 카드 1장의 상징, 천사·악마 두 시선, 오늘의 작은 실천 팁과 스스로에게 던질 질문을 담은 심층 읽기 섹션을 추가했습니다. 타로를 더 잘 읽는 법을 다룬 칼럼 3편과 자주 묻는 질문 7개도 새로 정리했고, 사이트맵을 갱신했습니다.",
  },
  {
    date: "2026. 12. 16",
    title: "와와타로 공개 — 메이저 22장 양면 리딩 · 타로 도감 6,300자+ 오픈",
    desc: "메이저 아르카나 22장 핵심 덱, 천사 와와(강점·기회)와 악마 와와(리스크·주의점)의 양면 리딩, 원카드·쓰리 카드·러브·파이브 카드 네 가지 스프레드를 공개했습니다. 22장 전체 해설을 담은 타로 도감(6,300자 이상)과 개인정보처리방침·이용약관·문의 페이지도 함께 열었습니다.",
  },
  {
    date: "2026. 12. 16",
    title: "모바일 퍼스트 순백 에디토리얼 UI 개편 · 검색 색인 등록",
    desc: "480px 모바일 퍼스트 순백 에디토리얼 화면으로 전면 개편하고, Google Search Console에 사이트를 등록해 sitemap.xml을 제출했습니다. 라우트별 title·description·canonical을 정비해 검색엔진이 주요 페이지를 읽을 수 있도록 했습니다.",
  },
];

export function About() {
  useSeo({
    title: "와와 소개 · 와와타로",
    description:
      "와와타로의 천사 와와(강점·기회)와 악마 와와(리스크·주의점)를 소개합니다. 메이저 아르카나 22장 핵심 덱으로 같은 카드를 두 시선으로 읽는 이유를 확인하세요.",
    path: "/about",
  });

  return (
    <div className="about">
      {/* === Hero === */}
      <section className="about-hero">
        <motion.div
          className="about-hero__visual"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <WawaMascot mode="pair" />
        </motion.div>

        <motion.span
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          🐕 와와타로 · wawatarot
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >
          카드는 거짓말을 못합니다. <em>와와도 마찬가지입니다.</em>
        </motion.h1>

        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
        >
          와와타로는 메이저 아르카나 22장 핵심 덱으로 지금 당신의 상황을
          읽습니다.
          <br />
          78장 전체 덱 대신 인생의 큰 흐름과 전환을 담은 22장만 골라, 한 장의
          해석을 더 깊고 선명하게 전합니다.
          <br />
          듣기 좋은 말을 골라서 드리지 않습니다. 겁을 줘서 불안하게 만들지도
          않습니다. 카드가 보여주는 것만, 정확히 그만큼만 이야기합니다.
        </motion.p>
      </section>

      {/* === 사용 방법 === */}
      <motion.section
        className="about-block"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="about-block__head">
          <span className="about-block__badge">📖</span>
          <h2>사용 방법</h2>
        </div>
        <ol className="about-steps">
          <li>
            <span className="about-steps__num">01</span>
            <p>
              지금 제일 마음에 걸리는 질문을 하나 고르십시오. <br />
              연애도 되고, 학교도 되고, 직장도 되고,{" "}
              <em>"요즘 내가 왜 이러지"</em> 싶은 것도 됩니다.
            </p>
          </li>
          <li>
            <span className="about-steps__num">02</span>
            <p>
              질문을 정했으면 생각을 잠깐 멈추고 끌리는 카드 하나를 뽑습니다.
            </p>
          </li>
          <li>
            <span className="about-steps__num">03</span>
            <p>
              뽑은 카드 한 장을 <strong>😇 천사 와와(강점·기회)</strong> 와{" "}
              <strong>😈 악마 와와(리스크·주의점)</strong> 가 동시에, 정반대
              시선으로 읽어 줍니다.
              <br />
              같은 카드인데 보는 시선에 따라 이야기가 달라집니다.
            </p>
          </li>
        </ol>
      </motion.section>

      {/* === 와와타로의 관점 === */}
      <motion.section
        className="about-block"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="about-block__head">
          <span className="about-block__badge">✨</span>
          <h2>와와타로의 관점</h2>
        </div>
        <p className="about-block__lead">
          와와타로에는 같은 카드를 읽는 <strong>두 가지 시선</strong>이 있습니다.
          메이저 22장 핵심 덱에서 뽑은 카드 한 장을, 천사 와와와 악마 와와가
          정반대 시선으로 함께 읽어 줍니다.
        </p>

        <div className="about-pair">
          <article className="about-pair__card about-pair__card--angel">
            <div className="about-pair__visual">
              <WawaMascot mode="angel" shadow={false} />
            </div>
            <div className="about-pair__body">
              <header>
                <span className="about-pair__emoji" aria-hidden="true">
                  😇
                </span>
                <h3>천사와와</h3>
                <span className="about-pair__sub">강점·기회를 봅니다</span>
              </header>
              <p>
                카드 안에서 <strong>강점과 기회가 열려 있는 쪽</strong>을
                읽습니다. 지금 당신이 미처 보지 못하고 있을 수 있는{" "}
                <em>가능성의 맥락</em>을 짚어 줍니다.
              </p>
            </div>
          </article>

          <article className="about-pair__card about-pair__card--demon">
            <div className="about-pair__visual">
              <WawaMascot mode="demon" shadow={false} />
            </div>
            <div className="about-pair__body">
              <header>
                <span className="about-pair__emoji" aria-hidden="true">
                  😈
                </span>
                <h3>악마와와</h3>
                <span className="about-pair__sub">리스크·주의점을 봅니다</span>
              </header>
              <p>
                카드 안에서 <strong>리스크와 주의점, 조심해야 할 쪽</strong>을
                읽습니다. 지금 당신이 알고 있지만{" "}
                <em>외면하고 싶은 빈틈의 맥락</em>을 짚어 줍니다.
              </p>
            </div>
          </article>
        </div>

        <div className="about-example">
          <span className="about-example__title">
            💡 재회운에서 같은 카드를 뽑았을 때
          </span>
          <ul>
            <li>
              <span className="about-example__tag about-example__tag--angel">
                😇 천사와와
              </span>
              <span className="about-example__quote">
                "아직 완전히 끝난 인연처럼 보이지는 않습니다."
              </span>
            </li>
            <li>
              <span className="about-example__tag about-example__tag--demon">
                😈 악마와와
              </span>
              <span className="about-example__quote">
                "끝나지 않은 감정과 끝나지 않은 관계는 다른 이야기입니다."
              </span>
            </li>
          </ul>
          <p className="about-example__close">
            둘 다 틀린 말이 아닙니다. <br />
            <strong>어느 쪽을 먼저 볼지는 오늘의 당신이 결정합니다.</strong>
          </p>
        </div>
      </motion.section>

      {/* === 운영 현황 · 최근 업데이트 이력 === */}
      <motion.section
        className="about-block"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        aria-labelledby="about-operation-title"
      >
        <div className="about-block__head">
          <span className="about-block__badge" aria-hidden="true">
            📋
          </span>
          <h2 id="about-operation-title">운영 현황 · 최근 업데이트</h2>
        </div>
        <p className="about-block__lead">
          와와타로는 한 사람이 직접 기획·제작·운영하는 무료 타로 서비스입니다.
          콘텐츠와 화면을 꾸준히 다듬으며 운영 현황을 이곳에 투명하게 기록합니다.
        </p>

        <dl className="op-status">
          {OPERATION_FACTS.map((fact) => (
            <div key={fact.label} className="op-status__row">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="op-log__heading">최근 업데이트 이력</h3>
        <ol className="op-log">
          {UPDATE_LOG.map((entry) => (
            <li key={entry.title} className="op-log__item">
              <span className="op-log__date">{entry.date}</span>
              <strong className="op-log__title">{entry.title}</strong>
              <p className="op-log__desc">{entry.desc}</p>
            </li>
          ))}
        </ol>
      </motion.section>

      <motion.div
        className="about-cta"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Link to="/reading/one-card" className="btn btn-primary">
          🐕 와와에게 카드 한 장 받기
        </Link>
      </motion.div>
    </div>
  );
}
