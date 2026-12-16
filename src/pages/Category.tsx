import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getCategory, type CategoryId } from "../data/categories";
import { getCardById, type TarotCard } from "../data/tarotCards";
import { getVoice } from "../data/voiceTexts";
import { useSeo } from "../utils/seo";

/**
 * 카테고리별 대표 메이저 카드 3장 — 검색 유입 랜딩에서 주제의 온도를 먼저 보여준다.
 * (키워드 + 천사/악마 한 줄 요약)
 */
const FEATURED_CARD_IDS: Record<CategoryId, string[]> = {
  love: ["major_06", "major_03", "major_17"], // 연인 · 여황제 · 별
  career: ["major_01", "major_04", "major_21"], // 마법사 · 황제 · 세계
  mind: ["major_02", "major_09", "major_18"], // 여사제 · 은둔자 · 달
  today: ["major_19", "major_10", "major_00"], // 태양 · 운명의 수레바퀴 · 바보
};

function getFeaturedCards(categoryId: CategoryId): TarotCard[] {
  return FEATURED_CARD_IDS[categoryId]
    .map((id) => getCardById(id))
    .filter((c): c is TarotCard => Boolean(c));
}

/**
 * 카테고리별 리딩 팁 — 검색 유입 랜딩이 얇은 페이지로 보이지 않도록
 * 질문 고르는 법·해석 포인트·주의사항을 충분한 문단으로 정리한다.
 */
const CATEGORY_TIPS: Record<
  CategoryId,
  { title: string; intro: string; points: string[]; closing: string }
> = {
  love: {
    title: "연애 타로, 이렇게 읽으면 더 선명해요",
    intro:
      "연애 고민은 대체로 ‘그 사람의 마음’과 ‘지금이 맞는 타이밍인지’ 두 가지로 모입니다. 와와타로는 상대의 속마음을 단정하기보다, 두 사람이 각자 어디에 서 있는지 비추는 쪽을 택합니다. 같은 카드도 천사 와와는 열려 있는 가능성을, 악마 와와는 놓치기 쉬운 집착과 감정 소모를 짚어 주니 두 해석을 나란히 놓고 읽어 보세요.",
    points: [
      "‘그 사람도 내 생각할까?’처럼 상대의 마음을 묻는 질문은 지금 관계의 온도를 확인하는 데 좋습니다. 다만 카드가 보여 주는 건 상대의 확정된 속마음이 아니라 두 사람 사이의 흐름이에요.",
      "먼저 연락할지 고민된다면 ‘먼저 연락해도 될까?’ 질문으로 타이밍을 봅니다. 천사 와와가 기회를 열어 줘도, 악마 와와가 감정 소모를 경고하면 보낼 문장을 한 번 더 다듬어 보세요.",
      "썸과 재회는 결과를 단정하기보다 ‘내가 어떤 태도로 다가가면 좋을까’로 질문을 바꾸면 훨씬 구체적인 행동이 보입니다.",
      "연애 리딩은 하루에 여러 번 반복하기보다, 한 질문에 한 번만 뽑고 마음이 가라앉은 뒤 다시 읽는 편이 좋습니다.",
    ],
    closing:
      "질문을 고르기 어렵다면 위의 질문 칩 중 지금 가장 마음에 걸리는 하나를 눌러 보세요. 메이저 22장 핵심 덱에서 카드 한 장을 뽑으면, 연인·여제·별처럼 연애에서 자주 만나는 카드의 메시지를 천사와 악마의 두 시선으로 받아 볼 수 있습니다.",
  },
  career: {
    title: "학교·진로 타로, 이렇게 읽으면 더 선명해요",
    intro:
      "면접·발표·시험·이직처럼 결과가 걸린 순간의 고민은 ‘잘 될까?’에서 멈추기 쉽습니다. 와와타로는 예측보다 지금 내가 준비할 수 있는 것에 초점을 맞춥니다. 천사 와와는 이미 갖춰진 강점과 흐르는 기회를, 악마 와와는 놓치기 쉬운 빈틈과 과로를 짚어 줘요.",
    points: [
      "‘오늘 면접·발표 잘 풀릴까?’ 같은 질문은 당일의 컨디션과 태도를 정리하는 데 유용합니다. 좋은 카드가 나와도 악마 와와의 주의점은 미리 점검 목록으로 옮겨 두세요.",
      "지원 여부가 고민된다면 ‘이 회사·팀 지원해도 될까?’ 질문으로 내 강점이 그 자리에서 잘 쓰일지 살펴봅니다.",
      "이직이나 전환이 고민이라면 ‘지금이 움직일 타이밍인지, 조금 더 준비할 때인지’를 나눠서 물어보세요. 카드 한 장은 방향을, 세 장은 흐름을 보여 줍니다.",
      "시험·과제의 흐름을 물을 때는 남은 기간과 현재의 집중도를 함께 적어 두면 훨씬 구체적인 조언을 얻을 수 있습니다.",
    ],
    closing:
      "질문 칩을 골라 리딩을 시작하면 마법사·황제·세계처럼 진로에서 자주 만나는 카드의 키워드와 양면 해석을 확인할 수 있습니다. 결과를 예언으로 받아들이기보다, 오늘 바로 손댈 수 있는 우선순위 하나를 골라 가세요.",
  },
  mind: {
    title: "마음 타로, 이렇게 읽으면 더 선명해요",
    intro:
      "이유 없이 마음이 흔들리는 날에는 질문조차 잘 떠오르지 않습니다. 마음 카테고리의 질문은 ‘무엇이 정답인가’보다 ‘지금 내가 어디에 있는가’를 들여다보는 데 맞춰져 있어요. 천사 와와는 스스로를 다독일 근거를, 악마 와와는 외면해 온 감정과 피로를 조용히 짚어 줍니다.",
    points: [
      "‘지금 내가 놓치고 있는 건?’ 질문은 분명히 있는데 보이지 않는 것을 찾을 때 좋습니다. 여사제나 은둔자처럼 안쪽을 비추는 카드가 나오면 잠시 혼자 정리하는 시간을 가져 보세요.",
      "결정을 앞두고 있다면 ‘이 결정 후회 안 할까?’보다 ‘이 결정을 어떤 시선으로 바라보면 좋을까?’로 물어보면 카드가 태도를 비춰 줍니다.",
      "‘오늘 나에게 필요한 한 마디’는 질문이 없어도 바로 뽑을 수 있습니다. 별·달·태양처럼 감정의 결을 보여 주는 카드가 위로와 함께 점검할 지점을 건넵니다.",
      "마음이 크게 지칠 때는 타로에 기대기 전에 신뢰할 수 있는 사람이나 전문 상담에 이야기를 꺼내는 것이 먼저입니다. 와와는 그 옆에서 생각을 정리하는 거울 역할을 합니다.",
    ],
    closing:
      "질문 칩을 눌러 리딩을 시작하면 여사제·은둔자·달처럼 마음에서 자주 만나는 카드의 해석을 천사와 악마의 두 시선으로 받아 볼 수 있습니다. 답이 마음에 들지 않아도 단정하지 말고, 잠시 두고 천천히 다시 읽어 보세요.",
  },
  today: {
    title: "오늘의 운세, 이렇게 읽으면 더 선명해요",
    intro:
      "특별한 고민이 없는 날에도 하루의 방향을 가볍게 점검할 수 있습니다. 오늘의 운세 카테고리는 매일 반복해서 읽어도 부담 없는 질문들로 구성했어요. 천사 와와는 오늘 붙잡아야 할 기회를, 악마 와와는 지나치기 쉬운 변수와 주의점을 짚어 줍니다.",
    points: [
      "‘오늘 하루 총운과 조심할 변수’는 하루를 시작하거나 마무리할 때 가장 무난한 질문입니다. 태양·수레바퀴·세계처럼 흐름을 상징하는 카드가 나오면 오늘의 우선순위를 정해 보세요.",
      "‘오늘 붙잡아야 할 기회’는 지나치면 아쉬운 한 가지를 찾을 때 좋습니다. 작은 연락이나 제안도 카드가 가리키면 한 번 더 눈여겨보세요.",
      "‘오늘의 한마디’와 ‘오늘의 행운 아이템’은 가볍게 하루의 분위기를 환기하는 질문입니다. 색·숫자·방향 같은 힌트는 재미로만 받아들이세요.",
      "같은 질문을 하루에도 여러 번 반복하면 해석이 달라져 오히려 헷갈릴 수 있습니다. 오늘의 리딩은 하루 한 번이면 충분합니다.",
    ],
    closing:
      "질문 칩을 골라 카드 한 장을 뽑으면 태양·수레바퀴·바보처럼 오늘의 날씨를 상징하는 메이저 카드의 키워드와 두 시선 해석을 확인할 수 있습니다. 결과는 예언이 아니라 오늘 하루를 보내는 참고로 가볍게 써 주세요.",
  },
};

export function Category() {
  const { categoryId = "" } = useParams<{ categoryId: string }>();
  const category = getCategory(categoryId);

  useSeo({
    title: category
      ? `${category.name} 타로 운세 · 와와타로`
      : "존재하지 않는 카테고리 · 와와타로",
    description: category
      ? `${category.description} ${category.name} 카테고리에서 지금 마음에 걸리는 질문을 골라 와와에게 카드 한 장을 받아보세요.`
      : "찾으시는 카테고리가 없습니다. 와와타로 홈에서 다시 선택해 보세요.",
    path: category ? `/c/${category.id}` : "/",
    noindex: !category,
  });

  if (!category) return <Navigate to="/" replace />;

  const featured = getFeaturedCards(category.id);

  return (
    <div className={`category category--${category.accent}`}>
      <motion.section
        className="category__hero lp-cut"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Link to="/" className="category__back">
          ← 홈으로
        </Link>
        <span className="category__emoji" aria-hidden="true">
          {category.emoji}
        </span>
        <h1>{category.name}</h1>
        <p className="category__tagline">{category.tagline}</p>
        <p className="category__desc">{category.description}</p>
      </motion.section>

      <section
        className="category__questions"
        aria-label={`${category.name} 카테고리의 질문 칩`}
      >
        <h2 className="category__section-title">
          <span aria-hidden="true">💬</span> 이 주제로 바로 물어보기
        </h2>
        <div className="category-chips">
          {category.questions.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: i * 0.05,
                ease: "easeOut",
              }}
            >
              <Link
                to={`/reading?cat=${category.id}&q=${q.id}`}
                className="category-chip"
                title={q.hint}
              >
                <span className="category-chip__index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong className="category-chip__label">{q.label}</strong>
                {q.hint && (
                  <span className="category-chip__hint">{q.hint}</span>
                )}
                <span className="category-chip__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        className="category__featured"
        aria-labelledby="category-featured-title"
      >
        <h2 id="category-featured-title" className="category__section-title">
          <span aria-hidden="true">🌙</span> {category.name}에서 자주 만나는
          메이저 카드 3장
        </h2>
        <div className="category-cards">
          {featured.map((card, i) => (
            <motion.article
              key={card.id}
              className="feature-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.08,
                ease: "easeOut",
              }}
            >
              <div className="feature-card__top">
                <div className="feature-card__thumb">
                  <img
                    src={card.image}
                    alt={`${card.name} 카드`}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="feature-card__title">
                  <span className="feature-card__num">
                    {String(card.number).padStart(2, "0")}
                  </span>
                  <h3>{card.name}</h3>
                  <span className="feature-card__en">{card.nameEn}</span>
                </div>
              </div>

              <div className="feature-card__kw">
                {card.keywords.slice(0, 4).map((k) => (
                  <span key={k} className="kw">
                    {k}
                  </span>
                ))}
              </div>

              <p className="feature-card__voice feature-card__voice--angel">
                <span className="feature-card__voice-tag">😇 천사 와와</span>
                {getVoice(card, "angel", false)}
              </p>
              <p className="feature-card__voice feature-card__voice--demon">
                <span className="feature-card__voice-tag">😈 악마 와와</span>
                {getVoice(card, "demon", false)}
              </p>

              <div className="feature-card__links">
                <Link
                  to={`/guide#arcana-${card.id}`}
                  className="feature-card__link"
                >
                  도감에서 자세히 보기 →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="category__tips" aria-labelledby="category-tips-title">
        <h2 id="category-tips-title" className="category__section-title">
          <span aria-hidden="true">📖</span> {CATEGORY_TIPS[category.id].title}
        </h2>
        <div className="category-tips__body">
          <p className="category-tips__intro">
            {CATEGORY_TIPS[category.id].intro}
          </p>
          <ul className="category-tips__list">
            {CATEGORY_TIPS[category.id].points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="category-tips__closing">
            {CATEGORY_TIPS[category.id].closing}
          </p>
        </div>
      </section>

      <section className="category__cta y2k-window" aria-label="리딩 시작">
        <div className="y2k-window__bar">
          <span className="y2k-window__app" aria-hidden="true">
            🔮
          </span>
          <span className="y2k-window__name">wawa_reading.exe</span>
          <span className="y2k-window__controls" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="category__cta-body">
          <p>
            <strong>{category.name}</strong> 질문을 골랐다면, 이제 카드 한 장을
            뽑을 차례예요.
          </p>
          <Link
            to={`/reading?cat=${category.id}`}
            className="btn btn-primary"
          >
            🐕 와와에게 카드 한 장 받기
          </Link>
        </div>
      </section>
    </div>
  );
}
