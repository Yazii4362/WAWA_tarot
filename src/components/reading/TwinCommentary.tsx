import { motion } from "framer-motion";
import type { SpreadDefinition } from "../../data/spreads";
import type { DrawnCard } from "../../utils/tarot";
import { getVoice } from "../../data/voiceTexts";

/**
 * 결과 페이지 본체 — 천사/악마 두 시선을 좌우로 나란히 보여주는 트윈 패널.
 *
 *  ┌ 기회 vs 리스크 게이지  (상단 요약 바)          ┐
 *  ├ 😇 천사와와(강점·기회)   │ 😈 악마와와(리스크·주의점) ┤
 *  └ 행동 한 줄 요약 (하단)                        ┘
 *
 * - 메이저 22장 핵심 덱 기준. 카드 갯수에 상관 없이(1/3/5) 카드별 voice 를 한 줄씩 풀어 보여준다.
 * - 메터 점수는 메이저 22장의 정/역 비율과 카드 번호 흐름으로 결정 (deterministic).
 * - 데스크톱: 좌우 2컬럼 / 모바일: 천사 위, 악마 아래로 스택.
 */
export function TwinCommentary({
  spread,
  cards,
}: {
  spread: SpreadDefinition;
  cards: DrawnCard[];
}) {
  const focalIdx = Math.floor(cards.length / 2);
  const focal = cards[focalIdx];
  const focalAngel = focal ? getVoice(focal.card, "angel", focal.reversed) : "";
  const focalDemon = focal ? getVoice(focal.card, "demon", focal.reversed) : "";

  const scores = buildTwinScores(cards);
  const labels = getMetricLabels(spread.id);

  const angelMeters: PanelMeter[] = [
    { label: labels.angel[0], value: scores.angel.a },
    { label: labels.angel[1], value: scores.angel.b },
    { label: labels.angel[2], value: scores.angel.c },
  ];
  const demonMeters: PanelMeter[] = [
    { label: labels.demon[0], value: scores.demon.a },
    { label: labels.demon[1], value: scores.demon.b },
    { label: labels.demon[2], value: scores.demon.c },
  ];

  const avg = (list: PanelMeter[]) =>
    list.reduce((sum, m) => sum + m.value, 0) / Math.max(1, list.length);
  const angelAvg = avg(angelMeters);
  const demonAvg = avg(demonMeters);
  const total = Math.max(0.01, angelAvg + demonAvg);
  const chancePct = Math.round((angelAvg / total) * 100);
  const riskPct = 100 - chancePct;

  const topAngel = topMeter(angelMeters);
  const topDemon = topMeter(demonMeters);
  const actionLine = buildActionLine(chancePct, topAngel.label, topDemon.label);

  return (
    <div className="twin-commentary">
      <section
        className="twin-gauge"
        aria-label="기회 대 리스크 요약 게이지"
      >
        <div className="twin-gauge__head">
          <span className="twin-gauge__title">
            <span aria-hidden="true">😇</span> 기회 vs 리스크{" "}
            <span aria-hidden="true">😈</span>
          </span>
          <span className="twin-gauge__score">
            <strong className="twin-gauge__score-angel">
              기회 {chancePct}
            </strong>
            <span className="twin-gauge__vs">VS</span>
            <strong className="twin-gauge__score-demon">
              리스크 {riskPct}
            </strong>
          </span>
        </div>
        <div
          className="twin-gauge__bar"
          role="img"
          aria-label={`기회 ${chancePct}퍼센트, 리스크 ${riskPct}퍼센트`}
        >
          <span
            className="twin-gauge__fill twin-gauge__fill--angel"
            style={{ width: `${chancePct}%` }}
          />
          <span
            className="twin-gauge__fill twin-gauge__fill--demon"
            style={{ width: `${riskPct}%` }}
          />
        </div>
        <p className="twin-gauge__caption">
          천사 와와와 악마 와와의 지표 6개를 합산한 오늘의 기울기예요.
        </p>
      </section>

      <div className="twin-commentary__grid">
        <CommentaryPanel
          side="angel"
          title="천사 와와 · 강점·기회"
          tagline="같은 카드에서 강점과 기회, 열려 있는 쪽을 먼저 읽어요."
          spread={spread}
          cards={cards}
          focalQuote={focalAngel}
          meters={angelMeters}
          delay={0.05}
        />

        <CommentaryPanel
          side="demon"
          title="악마 와와 · 리스크·주의점"
          tagline="같은 카드에서 리스크와 빈틈, 조심할 지점을 짚어요."
          spread={spread}
          cards={cards}
          focalQuote={focalDemon}
          meters={demonMeters}
          delay={0.18}
        />
      </div>

      <p className="twin-action">
        <span className="twin-action__badge">🐕 행동 한 줄</span>
        <span className="twin-action__text">{actionLine}</span>
      </p>
    </div>
  );
}

/* ───────── Panel ───────── */

interface PanelMeter {
  label: string;
  value: number;
}

function topMeter(meters: PanelMeter[]): PanelMeter {
  return meters.reduce((best, m) => (m.value > best.value ? m : best), meters[0]);
}

function buildActionLine(
  chancePct: number,
  topAngel: string,
  topDemon: string
): string {
  if (chancePct >= 50) {
    return `오늘은 '${topAngel}'을 앞세워 움직이되, '${topDemon}'만 한 번 더 확인하고 결정하세요.`;
  }
  return `먼저 '${topDemon}'부터 정리하고, '${topAngel}'은 서두르지 말고 천천히 꺼내세요.`;
}

function CommentaryPanel({
  side,
  title,
  tagline,
  spread,
  cards,
  focalQuote,
  meters,
  delay,
}: {
  side: "angel" | "demon";
  title: string;
  tagline: string;
  spread: SpreadDefinition;
  cards: DrawnCard[];
  focalQuote: string;
  meters: PanelMeter[];
  delay: number;
}) {
  return (
    <motion.article
      className={`commentary commentary--${side} y2k-window`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <header className="commentary__head">
        <WawaAvatar side={side} />
        <div className="commentary__head-text">
          <h3 className="commentary__title">{title}</h3>
          <p className="commentary__tagline">{tagline}</p>
        </div>
      </header>

      <div className="commentary__body">
        {cards.map(({ card, reversed }, i) => {
          const text = getVoice(card, side, reversed);
          const pos = spread.positions[i];
          return (
            <p key={card.id + i} className="commentary__line">
              <span className="commentary__line-label">
                {pos?.label ?? `카드 ${i + 1}`} · {card.name}
                {reversed && <span className="commentary__line-rev">역</span>}
              </span>
              <span className="commentary__line-text">{text}</span>
            </p>
          );
        })}
      </div>

      <blockquote className={`commentary__quote commentary__quote--${side}`}>
        "{focalQuote}"
      </blockquote>

      <div className="commentary__meters" role="list">
        {meters.map((m) => (
          <PixelMeter
            key={m.label}
            label={m.label}
            value={m.value}
            side={side}
          />
        ))}
      </div>
    </motion.article>
  );
}

/* ───────── Avatar ───────── */

const AVATAR_SRC: Record<"angel" | "demon", string> = {
  angel: `${import.meta.env.BASE_URL}images/wawa/angel.webp`,
  demon: `${import.meta.env.BASE_URL}images/wawa/devil.webp`,
};

const AVATAR_ALT: Record<"angel" | "demon", string> = {
  angel: "천사와와",
  demon: "악마와와",
};

function WawaAvatar({ side }: { side: "angel" | "demon" }) {
  return (
    <div className={`wawa-avatar wawa-avatar--${side}`}>
      <img
        className="wawa-avatar__img"
        src={AVATAR_SRC[side]}
        alt={AVATAR_ALT[side]}
        draggable={false}
      />
    </div>
  );
}

/* ───────── Pixel Meter ───────── */

function PixelMeter({
  label,
  value,
  side,
}: {
  label: string;
  value: number;
  side: "angel" | "demon";
}) {
  const filled = Math.max(0, Math.min(5, value));
  return (
    <div className={`pixel-meter pixel-meter--${side}`} role="listitem">
      <span className="pixel-meter__label">{label}</span>
      <div className="pixel-meter__cells" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`pixel-meter__cell ${i < filled ? "is-filled" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ───────── Metric labels ───────── */

function getMetricLabels(spreadId: string): {
  angel: [string, string, string];
  demon: [string, string, string];
} {
  if (spreadId === "love") {
    return {
      angel: ["성공 가능성", "상대방 마음", "타이밍"],
      demon: ["리스크 수준", "감정 소모", "현실 가능성"],
    };
  }
  if (spreadId === "five") {
    return {
      angel: ["가능성", "지원세", "타이밍"],
      demon: ["리스크", "에너지 소모", "변수"],
    };
  }
  return {
    angel: ["가능성", "흐름", "타이밍"],
    demon: ["리스크", "감정 소모", "현실 부담"],
  };
}

/* ───────── Score derivation ─────────
 *
 * 카드 정/역 비율 + 메이저/슈트 분포로 1~5 사이 스코어를 결정.
 * deterministic 하므로 같은 카드 셋이면 항상 같은 메터.
 */

interface TwinScores {
  angel: { a: number; b: number; c: number };
  demon: { a: number; b: number; c: number };
}

function buildTwinScores(cards: DrawnCard[]): TwinScores {
  const total = Math.max(1, cards.length);
  const upright = cards.filter((c) => !c.reversed).length;
  const ratio = upright / total;
  const reversedRatio = 1 - ratio;

  const nums = cards.map((c) => c.card.number);
  const avg = nums.reduce((sum, n) => sum + n, 0) / total;
  const has = (targets: number[]) => nums.some((n) => targets.includes(n));

  const clamp = (v: number) => Math.max(1, Math.min(5, Math.round(v)));

  // 천사(강점·기회) — 정방향 비율과 카드 번호의 흐름으로 1~5 스코어
  const possibility = clamp(2 + ratio * 2.1 + (avg >= 10 ? 0.4 : 0.2));
  const flow = clamp(
    2 +
      ratio * 1.7 +
      (has([0, 1, 3, 6, 10, 14, 17, 19, 20, 21]) ? 0.5 : 0.2)
  );
  const timing = clamp(
    2 + ratio * 1.5 + (avg % 4) * 0.12 + (reversedRatio < 0.5 ? 0.4 : 0.1)
  );

  // 악마(리스크·주의점) — 역방향 비율과 주의 카드 번호로 1~5 스코어
  const risk = clamp(
    2 + reversedRatio * 2.4 + (has([15, 16, 18]) && ratio > 0 ? 0.4 : 0)
  );
  const emotionalCost = clamp(
    2 + reversedRatio * 1.8 + (has([6, 12, 13, 14]) ? 0.4 : 0)
  );
  const reality = clamp(
    2 + reversedRatio * 1.4 + (has([4, 5, 7, 10, 16, 21]) ? 0.4 : 0)
  );

  return {
    angel: { a: possibility, b: flow, c: timing },
    demon: { a: risk, b: emotionalCost, c: reality },
  };
}
