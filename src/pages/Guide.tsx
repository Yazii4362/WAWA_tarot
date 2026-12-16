import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AdSlot } from "../components/AdSlot";
import { spreads } from "../data/spreads";
import { majorArcana } from "../data/tarotCards";
import { getVoice } from "../data/voiceTexts";
import { useSeo } from "../utils/seo";

/* ── 타로 도감: 키워드 필터 + 접고 펴는 아코디언 ──
 * 22장 전부가 DOM에 마운트된 상태로 유지된다(<details>).
 * 필터는 "전체"가 기본값이라 크롤러/첫 방문자는 22장 전체 텍스트를 그대로 읽는다. */
type GuideTheme = "all" | "love" | "career" | "mind";

const GUIDE_FILTERS: { id: GuideTheme; emoji: string; label: string }[] = [
  { id: "all", emoji: "🌙", label: "전체" },
  { id: "love", emoji: "💖", label: "연애" },
  { id: "career", emoji: "🎓", label: "진로" },
  { id: "mind", emoji: "☁️", label: "마음" },
];

const THEME_LABEL: Record<Exclude<GuideTheme, "all">, string> = {
  love: "연애",
  career: "진로",
  mind: "마음",
};

/** 카드별 주제 태그 (한 장이 여러 필터에 걸칠 수 있음) */
const ARCANA_THEMES: Record<string, Exclude<GuideTheme, "all">[]> = {
  major_00: ["career", "mind"],
  major_01: ["career", "mind"],
  major_02: ["love", "mind"],
  major_03: ["love", "mind"],
  major_04: ["career"],
  major_05: ["career", "love"],
  major_06: ["love", "career"],
  major_07: ["career", "love"],
  major_08: ["love", "career"],
  major_09: ["mind"],
  major_10: ["career", "love"],
  major_11: ["career", "love"],
  major_12: ["mind", "career"],
  major_13: ["career", "mind"],
  major_14: ["love", "mind"],
  major_15: ["love", "mind"],
  major_16: ["career", "mind"],
  major_17: ["love", "mind"],
  major_18: ["love", "mind"],
  major_19: ["love", "career"],
  major_20: ["career", "mind"],
  major_21: ["career", "love"],
};

interface SpreadAdvice {
  badge: string;
  when: string;
  tip: string;
}

const SPREAD_ADVICE: Record<string, SpreadAdvice> = {
  "one-card": {
    badge: "1장",
    when: "지금 이 순간에 필요한 한 마디가 필요할 때 고르는 스프레드입니다. 오늘의 운세나 ‘지금 내게 필요한 것이 뭐지?’처럼 한 가지에만 집중하고 싶을 때 잘 맞습니다. 카드 한 장은 뾰족한 답보다 지금의 내 태도를 비춰 주는 거울에 가깝습니다.",
    tip: "카드가 알려주는 것을 ‘결과’가 아니라 ‘지금 나에게 필요한 시선’으로 읽어 보십시오.",
  },
  "three-card": {
    badge: "3장",
    when: "과거·현재·미래의 흐름을 시간 순서로 봅니다. 지금 고민이 어떤 과정을 거쳐 여기까지 왔고, 어디로 이어질 수 있는지 정리하고 싶을 때 좋습니다. 시험·이직·인간관계처럼 ‘흐름’이 궁금한 일에 어울립니다.",
    tip: "과거 카드는 원인을 탓하는 자리가 아니라, 지금의 나를 이해하는 배경으로 읽습니다.",
  },
  love: {
    badge: "3장 · 연애",
    when: "당신의 마음, 상대의 마음, 관계의 흐름을 세 장으로 봅니다. 연애운은 물론 썸과 재회처럼 두 사람 사이의 결이 궁금할 때 고르십시오. 상대의 속마음을 단정하기보다, 두 사람이 각자 어디에 서 있는지 확인하는 데 초점을 맞춥니다.",
    tip: "상대 카드가 마음에 들지 않아도 성급히 단정하지 말고, 세 번째 카드의 ‘관계의 흐름’까지 함께 읽으세요.",
  },
  "five-card": {
    badge: "5장",
    when: "현재 상황, 원인, 조언, 주의할 점, 가능한 결과까지 다섯 각도에서 한 문제를 입체적으로 풀어냅니다. 직업운·진로·프로젝트처럼 변수가 많고 결정을 미루고 있는 일에 어울립니다. 카드가 많을수록 답이 길어지는 대신, 무엇부터 손대야 할지 우선순위가 보입니다.",
    tip: "‘가능한 결과’는 예언이 아니라 지금 이대로 갔을 때의 방향입니다. 마음에 들지 않으면 ‘조언’과 ‘주의할 점’부터 바꿔 보십시오.",
  },
};

const CATEGORY_PICKS = [
  {
    emoji: "💖",
    label: "연애운",
    to: "/c/love",
    text: "상대 마음이 궁금하면 러브 스프레드, 가볍게 물어보고 싶으면 연애 카테고리의 원카드로 시작하세요.",
  },
  {
    emoji: "🎓",
    label: "직업운 · 진로",
    to: "/c/career",
    text: "준비 중인 일의 흐름은 쓰리 카드, 변수가 많고 결정을 미뤄 둔 문제는 파이브 카드가 잘 맞습니다.",
  },
  {
    emoji: "☁️",
    label: "마음",
    to: "/c/mind",
    text: "이유 없이 마음이 흔들릴 때는 원카드로 ‘지금 나에게 필요한 말’을 한 장 받아 보십시오.",
  },
  {
    emoji: "🎴",
    label: "오늘의 운세",
    to: "/c/today",
    text: "특별한 고민이 없어도 괜찮습니다. 원카드로 오늘 하루의 분위기와 한마디를 확인해 보세요.",
  },
];

const QUESTION_EXAMPLES = [
  {
    bad: "내가 언제 취업될까?",
    good: "지금 취업 준비에서 가장 보완해야 할 부분은 무엇일까?",
  },
  {
    bad: "그 사람은 나를 좋아할까?",
    good: "이 관계에서 내가 어떤 마음으로 다가가면 좋을까?",
  },
  {
    bad: "이번 시험에 합격할 수 있을까?",
    good: "시험까지 남은 시간, 지금 집중해야 할 것은 무엇일까?",
  },
  {
    bad: "이 일을 계속해야 할까?",
    good: "이 일을 계속할 때와 그만둘 때, 각각 무엇을 준비해야 할까?",
  },
];

const FAQ_ITEMS = [
  {
    q: "와와타로는 무료인가요?",
    a: "네, 모든 타로 리딩과 가이드 콘텐츠는 무료로 이용할 수 있습니다. 서비스는 광고 수익으로 운영되며, 광고 영역은 콘텐츠 읽기를 방해하지 않는 위치에만 배치합니다.",
  },
  {
    q: "어떤 카드 덱을 사용하나요?",
    a: "메이저 아르카나 22장 핵심 덱을 사용합니다. 78장 전체 덱 대신 인생의 큰 흐름과 중요한 전환을 상징하는 22장만 추려, 한 장 한 장을 더 깊고 선명하게 읽습니다.",
  },
  {
    q: "질문을 꼭 써야 하나요?",
    a: "아니요. 질문을 비워 두고 카드를 뽑아도 됩니다. 다만 질문을 구체적으로 적을수록 카드의 메시지를 내 상황에 맞게 읽기 쉽습니다. 질문이 떠오르지 않으면 카테고리의 추천 질문 중 하나를 골라 보세요.",
  },
  {
    q: "역방향 카드가 나오면 안 좋은 건가요?",
    a: "아닙니다. 역방향은 나쁜 운을 뜻하기보다, 카드의 에너지가 막혀 있거나 안쪽으로 향하고 있는 상태를 보여 줍니다. 무엇을 점검하면 좋을지 알려 주는 신호로 읽어 보세요.",
  },
  {
    q: "같은 질문을 반복해서 물어도 되나요?",
    a: "같은 질문을 여러 번 뽑으면 해석이 달라져 오히려 더 혼란스러울 수 있습니다. 하나의 질문에는 한 번의 리딩으로 충분합니다. 답이 마음에 들지 않더라도 잠시 두고 다시 천천히 읽어 보시길 권합니다.",
  },
  {
    q: "천사 와와와 악마 와와는 어떻게 다른가요?",
    a: "같은 카드 한 장을 천사 와와는 강점과 기회가 열려 있는 쪽으로, 악마 와와는 리스크와 주의점, 놓치기 쉬운 빈틈으로 읽어 줍니다. 두 해석은 모두 같은 카드에서 나온 것이며, 어느 쪽이 맞고 틀리다기보다 정반대의 두 시선입니다.",
  },
  {
    q: "제가 입력한 질문이나 리딩 결과는 저장되나요?",
    a: "아니요. 질문과 카드 선택, 리딩 결과는 이용자의 브라우저 안에서만 처리되며 서버에 저장되지 않습니다. 자세한 내용은 개인정보처리방침을 확인해 주세요.",
  },
  {
    q: "타로 결과를 인생의 결정에 그대로 따라도 될까요?",
    a: "타로 리딩은 자기성찰과 엔터테인먼트를 위한 참고 자료입니다. 의료·법률·투자·재정 같은 중요한 결정은 반드시 전문가의 조언을 구하시고, 최종 결정과 그 결과에 대한 책임은 이용자 본인에게 있습니다.",
  },
  {
    q: "처음인데 어떤 스프레드부터 시작하면 좋을까요?",
    a: "처음이라면 원카드로 시작해 보세요. 카드 한 장에 익숙해지면 쓰리 카드로 흐름을 읽고, 연애나 진로처럼 관심 있는 주제가 분명할 때 러브 스프레드와 파이브 카드로 넓혀 가면 어렵지 않습니다.",
  },
];

export function Guide() {
  useSeo({
    title: "타로 도감 & 리딩 가이드 · 와와타로",
    description:
      "와와타로 타로 가이드. 메이저 22장 핵심 덱과 천사(강점·기회) × 악마(리스크·주의점) 양면 리딩, 스프레드 고르는 법(원카드·쓰리 카드·러브·파이브 카드), 정방향·역방향 해석 원리, 좋은 질문 작성법, 메이저 아르카나 22장 핵심 키워드와 자주 묻는 질문을 정리했습니다.",
    path: "/guide",
  });

  const location = useLocation();
  const [theme, setTheme] = useState<GuideTheme>("all");
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  // /guide#arcana-major_06 처럼 해시로 진입하면 해당 카드를 펼치고 스크롤
  useEffect(() => {
    const hash = location.hash;
    if (!hash.startsWith("#arcana-")) return;
    const id = hash.slice("#arcana-".length);
    if (!ARCANA_THEMES[id]) return;
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    const timer = window.setTimeout(() => {
      document
        .getElementById(`arcana-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const filterCounts = useMemo(() => {
    const counts: Record<GuideTheme, number> = {
      all: majorArcana.length,
      love: 0,
      career: 0,
      mind: 0,
    };
    for (const card of majorArcana) {
      for (const t of ARCANA_THEMES[card.id] ?? []) counts[t] += 1;
    }
    return counts;
  }, []);

  const visibleCards = useMemo(
    () =>
      theme === "all"
        ? majorArcana
        : majorArcana.filter((card) =>
            (ARCANA_THEMES[card.id] ?? []).includes(theme)
          ),
    [theme]
  );

  const allExpanded =
    visibleCards.length > 0 &&
    visibleCards.every((card) => openIds.has(card.id));

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
      return;
    }
    setOpenIds(new Set(visibleCards.map((card) => card.id)));
  };

  const handleToggle = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className="doc guide">
      <header className="doc-hero">
        <span className="doc-hero__eyebrow">📖 와와 타로 도감 · 리딩 가이드</span>
        <h1>
          타로가 처음이어도, <em>카드 한 장</em>부터.
        </h1>
        <p className="doc-hero__lead">
          와와타로에서 쓰는 메이저 아르카나 22장 핵심 덱의 읽는 법을 천천히 풀어
          놓았습니다. 천사 와와(강점·기회)와 악마 와와(리스크·주의점)의 양면
          리딩, 스프레드 고르는 법부터 질문 작성법까지 — 카드를 펼치기 전에 한 번
          읽어 두면 리딩이 훨씬 선명해집니다.
        </p>
      </header>

      <nav className="doc-toc" aria-label="가이드 목차">
        <a href="#spreads">01 스프레드 고르는 법</a>
        <a href="#direction">02 정방향·역방향 해석</a>
        <a href="#questions">03 좋은 질문 작성법</a>
        <a href="#major">04 메이저 아르카나 22장</a>
        <a href="#faq">05 자주 묻는 질문</a>
      </nav>

      {/* ── 01 스프레드 ── */}
      <section className="doc-block" id="spreads">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            🃏
          </span>
          <h2>타로 스프레드 고르는 법</h2>
        </div>
        <div className="doc-prose">
          <p>
            와와타로에는 고민의 크기와 깊이에 맞춰 고를 수 있는 네 가지
            스프레드가 있습니다. 모든 스프레드는 메이저 22장 핵심 덱에서 카드를
            뽑습니다. 고민이 작고 지금의 태도만 알고 싶다면 한 장, 일의 흐름을
            보고 싶다면 세 장, 연애는 러브 스프레드, 직업운처럼 변수가 많은
            문제는 파이브 카드를 고르십시오. 정답이 있는 것은 아니므로, 끌리는
            스프레드부터 가볍게 펼쳐 봐도 좋습니다.
          </p>
        </div>

        <div className="guide-spreads">
          {spreads.map((spread) => {
            const advice = SPREAD_ADVICE[spread.id];
            return (
              <article key={spread.id} className="guide-spread">
                <header className="guide-spread__head">
                  <span className="guide-spread__badge">
                    {advice?.badge ?? `${spread.count}장`}
                  </span>
                  <div>
                    <h3>{spread.name}</h3>
                    <span className="guide-spread__sub">
                      {spread.subtitle}
                    </span>
                  </div>
                </header>

                <div className="guide-spread__positions">
                  {spread.positions.map((pos) => (
                    <span key={pos.index} className="guide-spread__pos">
                      <strong>{pos.label}</strong> {pos.hint}
                    </span>
                  ))}
                </div>

                <p className="guide-spread__when">{advice?.when}</p>
                {advice?.tip && (
                  <p className="guide-spread__tip">
                    <span aria-hidden="true">💡</span> {advice.tip}
                  </p>
                )}

                <Link
                  to={`/reading/${spread.id}`}
                  className="guide-spread__link"
                >
                  {spread.name}로 바로 리딩하기 →
                </Link>
              </article>
            );
          })}
        </div>

        <h3 className="guide-subhead">주제별로 스프레드 고르기</h3>
        <div className="guide-picks">
          {CATEGORY_PICKS.map((pick) => (
            <Link key={pick.to} to={pick.to} className="guide-pick">
              <span className="guide-pick__emoji" aria-hidden="true">
                {pick.emoji}
              </span>
              <span className="guide-pick__label">{pick.label}</span>
              <span className="guide-pick__text">{pick.text}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 02 정방향·역방향 ── */}
      <section className="doc-block" id="direction">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            🔄
          </span>
          <h2>정방향·역방향 해석 원리</h2>
        </div>
        <div className="doc-prose">
          <p>
            타로 카드는 펼쳤을 때 위쪽이 위를 향하면 <strong>정방향</strong>,
            180도 거꾸로 놓이면 <strong>역방향</strong>으로 읽습니다. 와와타로는
            두 방향을 모두 해석합니다. 역방향이 나왔다고 해서 무조건 나쁜 일이
            생긴다는 뜻은 아닙니다. 정방향과 역방향은 선과 악이 아니라, 같은
            에너지가 어느 방향으로 흐르고 있는지를 보여 주는 나침반에 가깝습니다.
          </p>

          <div className="guide-direction-grid">
            <article className="guide-direction guide-direction--up">
              <span className="guide-direction__tag">정방향 · Upright</span>
              <h3>에너지가 앞으로 흐르는 상태</h3>
              <p>
                카드의 키워드와 의미가 자연스럽게 밖으로, 앞으로 움직입니다.
                지금의 상황에서 카드가 가리키는 긍정적인 흐름과 가능성을
                그대로 읽습니다. 예를 들어 <strong>바보</strong>가 정방향으로
                나오면 새로운 시작, 순수, 모험의 시기로 읽습니다.
              </p>
            </article>
            <article className="guide-direction guide-direction--rev">
              <span className="guide-direction__tag">역방향 · Reversed</span>
              <h3>에너지가 막히거나 안쪽으로 향하는 상태</h3>
              <p>
                카드의 에너지가 지연되거나, 안쪽으로 향하거나, 지나치게
                강해졌거나, 아직 때가 무르익지 않은 상태로 읽습니다. 같은{" "}
                <strong>바보</strong>가 역방향이면 무모함, 경솔함, 방황, 준비
                부족 — 시작하기 전에 발밑을 살펴야 한다는 신호가 됩니다.
              </p>
            </article>
          </div>

          <h3>역방향 카드가 나왔을 때 읽는 세 가지 질문</h3>
          <ul className="doc-list">
            <li>
              <strong>무엇이 막혀 있나?</strong> 그 카드의 정방향 의미 중 지금
              내가 제대로 쓰지 못하고 있는 것은 무엇인지 살펴봅니다.
            </li>
            <li>
              <strong>무엇이 과해지고 있나?</strong> 장점이 지나쳐 부작용이
              되는 지점이 있는지 확인합니다.
            </li>
            <li>
              <strong>무엇을 준비하면 좋을까?</strong> 역방향은 단죄가 아니라
              점검 목록입니다. “내가 무엇부터 손보면 좋을까?”로 질문을
              바꿔 보세요.
            </li>
          </ul>

          <div className="doc-callout">
            <span className="doc-callout__icon" aria-hidden="true">
              😇😈
            </span>
            <p>
              와와타로에서는 같은 카드 한 장을 <strong>천사 와와</strong>와{" "}
              <strong>악마 와와</strong>가 정반대 시선으로 함께 읽어 줍니다.
              천사 와와는 강점과 기회가 열려 있는 쪽을, 악마 와와는 리스크와
              주의점, 놓치기 쉬운 빈틈을 짚어 줍니다. 두 해석은 서로 틀린 말이
              아니며, 어느 쪽을 먼저 볼지는 오늘의 당신이 결정합니다.
            </p>
          </div>
        </div>
      </section>

      {/* ── 03 좋은 질문 ── */}
      <section className="doc-block" id="questions">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            ✍️
          </span>
          <h2>좋은 타로 질문 작성법</h2>
        </div>
        <div className="doc-prose">
          <p>
            좋은 질문이 좋은 리딩을 만듭니다. 타로는 미래를 단정하는 기계가
            아니라 지금의 나를 비춰 보는 도구입니다. 질문을 조금만 다듬어도
            카드의 메시지는 훨씬 또렷해지고, 리딩이 끝난 뒤의 행동까지
            달라집니다.
          </p>

          <ol className="doc-list doc-list--number">
            <li>
              <strong>예/아니오보다 ‘어떻게·무엇을’로 질문하세요.</strong> “그
              사람이 연락할까?”보다 “지금 이 관계에서 내가 어떤 태도를 취하면
              좋을까?”처럼 열린 질문이 구체적인 통찰을 줍니다.
            </li>
            <li>
              <strong>한 번에 하나씩 물어보세요.</strong> 여러 고민을 한 문장에
              욱여넣지 말고, 지금 가장 마음에 걸리는 하나만 고르십시오. 질문이
              여러 개라면 나눠서 여러 번 리딩하세요.
            </li>
            <li>
              <strong>내가 바꿀 수 있는 것에 초점을 맞추세요.</strong> 다른
              사람의 마음을 통제하는 질문보다 “내가 무엇을 준비하면 좋을까?”
              처럼 내 행동이 닿는 범위를 묻는 질문이 더 유용합니다.
            </li>
            <li>
              <strong>대상과 시기를 구체적으로 적으세요.</strong> “이번 달 안에”,
              “이번 면접에서”처럼 상황과 기간을 좁히면 카드의 메시지가 훨씬
              선명해집니다.
            </li>
            <li>
              <strong>질문이 없어도 괜찮습니다.</strong> 무엇을 물어야 할지
              모르겠다면 질문을 비워 두거나 “오늘 내게 필요한 한마디”처럼 가벼운
              질문으로 시작하세요. 카드가 지금 먼저 짚어 줄 말을 건넵니다.
            </li>
          </ol>

          <h3>질문 다듬기 전후 비교</h3>
          <div className="guide-qs">
            {QUESTION_EXAMPLES.map((ex) => (
              <div key={ex.good} className="guide-q">
                <p className="guide-q__bad">
                  <span className="guide-q__mark">✕</span>
                  <span>{ex.bad}</span>
                </p>
                <p className="guide-q__good">
                  <span className="guide-q__mark">✓</span>
                  <span>{ex.good}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 메이저 아르카나 22장 ── */}
      <section className="doc-block" id="major">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            🌙
          </span>
          <h2>메이저 아르카나 22장 핵심 키워드와 해석</h2>
        </div>
        <div className="doc-prose">
          <p>
            메이저 아르카나는 타로 78장 가운데 22장으로, 인생의 큰 흐름과 중요한
            전환을 상징합니다. 0번 바보에서 21번 세계까지, 마치 한 사람의
            여정처럼 이어집니다. 와와타로는 이 22장을 핵심 덱으로 사용합니다.
            아래는 리딩에서 만나게 되는 메이저 아르카나 22장의 정방향·역방향
            핵심 키워드와 해석입니다. 한 장이 뽑히면 그 카드에서 천사 와와는
            강점·기회를, 악마 와와는 리스크·주의점을 함께 짚어 줍니다.
          </p>
        </div>

        <div className="arcana-toolbar">
          <div
            className="arcana-filters"
            role="group"
            aria-label="메이저 아르카나 키워드 필터"
          >
            {GUIDE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`arcana-filter ${
                  theme === f.id ? "is-active" : ""
                }`}
                aria-pressed={theme === f.id}
                onClick={() => setTheme(f.id)}
              >
                <span aria-hidden="true">{f.emoji}</span>
                <span>{f.label}</span>
                <span className="arcana-filter__count">
                  {filterCounts[f.id]}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="arcana-toggle-all"
            onClick={toggleAll}
            aria-expanded={allExpanded}
          >
            {allExpanded ? "전체 접기 ▲" : "전체 펼치기 ▼"}
          </button>
        </div>

        <p className="arcana-count" aria-live="polite">
          {theme === "all"
            ? "메이저 아르카나 22장 전체"
            : `‘${THEME_LABEL[theme]}’ 키워드에 걸리는 카드 ${visibleCards.length}장`}
          {" · "}카드를 누르면 정방향·역방향 해석과 천사·악마의 한 줄이 펼쳐져요.
        </p>

        <div className="arcana-list">
          {visibleCards.map((card) => {
            const themes = ARCANA_THEMES[card.id] ?? [];
            const isOpen = openIds.has(card.id);
            return (
              <details
                key={card.id}
                id={`arcana-${card.id}`}
                className="arcana-item"
                open={isOpen}
                onToggle={(e) =>
                  handleToggle(card.id, e.currentTarget.open)
                }
              >
                <summary className="arcana-item__summary">
                  <span className="arcana-item__num" aria-hidden="true">
                    {String(card.number).padStart(2, "0")}
                  </span>
                  <span className="arcana-item__title">
                    <h3>{card.name}</h3>
                    <span className="arcana-item__en">{card.nameEn}</span>
                  </span>
                  <span className="arcana-item__tags">
                    {themes.map((t) => (
                      <span
                        key={t}
                        className={`arcana-tag arcana-tag--${t}`}
                      >
                        {THEME_LABEL[t]}
                      </span>
                    ))}
                  </span>
                  <span className="arcana-item__keywords">
                    {card.keywords.slice(0, 3).map((k) => (
                      <span key={k} className="kw">
                        {k}
                      </span>
                    ))}
                  </span>
                  <span className="arcana-item__chev" aria-hidden="true">
                    +
                  </span>
                </summary>

                <div className="arcana-item__body">
                  <div className="arcana-item__thumb">
                    <img
                      src={card.image}
                      alt={`${card.name} (${card.nameEn}) 카드 이미지`}
                      loading="lazy"
                      draggable={false}
                    />
                  </div>

                  <div className="arcana-item__rows">
                    <div className="arcana-row arcana-row--up">
                      <span className="arcana-card__label">정방향</span>
                      <div className="arcana-card__kw">
                        {card.keywords.map((k) => (
                          <span key={k} className="kw">
                            {k}
                          </span>
                        ))}
                      </div>
                      <p>{card.meaning}</p>
                    </div>

                    <div className="arcana-row arcana-row--rev">
                      <span className="arcana-card__label arcana-card__label--rev">
                        역방향
                      </span>
                      <div className="arcana-card__kw">
                        {card.keywordsRev.map((k) => (
                          <span key={k} className="kw kw--rev">
                            {k}
                          </span>
                        ))}
                      </div>
                      <p>{card.meaningRev}</p>
                    </div>

                    <div className="arcana-item__voices">
                      <p className="arcana-voice arcana-voice--angel">
                        <span className="arcana-voice__tag">😇 천사 와와</span>
                        {getVoice(card, "angel", false)}
                      </p>
                      <p className="arcana-voice arcana-voice--demon">
                        <span className="arcana-voice__tag">😈 악마 와와</span>
                        {getVoice(card, "demon", false)}
                      </p>
                    </div>
                  </div>
                </div>
              </details>
            );
          })}
        </div>

        <p className="guide-note">
          ※ 위 해석은 와와타로의 리딩에 쓰이는 기본 키워드입니다. 같은 카드라도
          질문과 주변 카드에 따라 이야기는 달라질 수 있습니다.
        </p>
      </section>

      {/* ── 05 FAQ ── */}
      <section className="doc-block" id="faq">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            ❓
          </span>
          <h2>자주 묻는 질문 (FAQ)</h2>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, i) => (
            <div key={item.q} className="faq-item">
              <h3 className="faq-item__q">
                <span className="faq-item__num">Q{i + 1}.</span>
                {item.q}
              </h3>
              <p className="faq-item__a">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="guide-cta">
        <div>
          <h2>카드를 읽을 준비가 되셨나요?</h2>
          <p>질문을 하나 고르고, 끌리는 카드를 펼쳐 보세요.</p>
        </div>
        <div className="guide-cta__actions">
          <Link to="/reading" className="btn btn-primary">
            🐕 와와에게 카드 한 장 받기
          </Link>
          <Link to="/about" className="btn btn-ghost">
            와와 소개 보기
          </Link>
        </div>
      </section>

      {/* 애드센스/애드핏 승인 후 환경변수만 설정하면 이 자리에 광고가 붙는다 */}
      <AdSlot slotId="guide" />
    </div>
  );
}
