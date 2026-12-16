import { useState } from "react";
import { motion } from "framer-motion";
import type { SpreadDefinition } from "../../data/spreads";
import type { DrawnCard } from "../../utils/tarot";
import { TwinCommentary } from "./TwinCommentary";
import { AdSlot } from "../AdSlot";

/**
 * 결과 페이지 본체.
 *
 *  ┌ Intro      : 작은 메타 + 사용자 질문
 *  ├ TwinPanels : 천사/악마 상하 비교가 결과의 메인
 *  ├ Disclaimer : 한 줄
 *  └ CTA bar    : "다른 고민도 물어보고 싶다면?" + 공유 + 다시 뽑기
 */
export function ReadingResult({
  spread,
  cards,
  question,
  onReshuffle,
  onReset,
}: {
  spread: SpreadDefinition;
  cards: DrawnCard[];
  question: string;
  onReshuffle: () => void;
  onReset: () => void;
}) {
  return (
    <motion.section
      className="result-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="result-window">
        <div className="result-window__body">
          <ResultIntro spread={spread} question={question} />

          <TwinCommentary spread={spread} cards={cards} />

          <p className="result-disclaimer">
            ※ 와와는 점쟁이가 아닙니다. 메이저 22장 핵심 덱을 천사(강점·기회)와
            악마(리스크·주의점)의 두 시선으로 읽어 줄 뿐이에요. 결정은 결국 당신의
            몫이에요.
          </p>

          <ResultCta
            spread={spread}
            question={question}
            onReshuffle={onReshuffle}
            onReset={onReset}
          />

          {/* 애드센스/애드핏 승인 후 환경변수만 설정하면 결과 맨 아래에 광고가 붙는다 */}
          <AdSlot slotId="reading-result" />
        </div>
      </div>
    </motion.section>
  );
}

/* ───────── Intro ───────── */

function ResultIntro({
  spread,
  question,
}: {
  spread: SpreadDefinition;
  question: string;
}) {
  return (
    <header className="result-intro">
      <span className="result-intro__eyebrow">🐕 와와의 양면 리딩 · 천사 × 악마</span>
      <h2 className="result-intro__title">
        {question ? `"${question}"` : `"${spread.name}을 펼쳤어요"`}
      </h2>
      <span className="result-intro__meta">
        {spread.name} · {spread.subtitle} · {spread.count}장 · 메이저 22장 핵심 덱
      </span>
    </header>
  );
}

/* ───────── Bottom CTA ───────── */

function ResultCta({
  spread,
  question,
  onReshuffle,
  onReset,
}: {
  spread: SpreadDefinition;
  question: string;
  onReshuffle: () => void;
  onReset: () => void;
}) {
  const [shareState, setShareState] = useState<"idle" | "shared" | "copied">(
    "idle"
  );

  const handleShare = async () => {
    if (typeof navigator === "undefined") return;
    const url = window.location.href;
    const title = `🐕 와와의 한 마디 — ${spread.name}`;
    const text = question
      ? `"${question}" · ${spread.name}`
      : `${spread.name} · ${spread.subtitle}`;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, text, url });
        setShareState("shared");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareState("copied");
      } else {
        return;
      }
    } catch {
      return;
    }
    setTimeout(() => setShareState("idle"), 2000);
  };

  const shareStatus =
    shareState === "shared"
      ? "✓ 공유했어요"
      : shareState === "copied"
        ? "✓ 링크 복사됨"
        : "";

  return (
    <div className="result-cta">
      <div className="result-cta__msg">
        <span className="result-cta__msg-icon" aria-hidden="true">
          🐕
        </span>
        <div>
          <span className="result-cta__title">다른 고민도 물어보고 싶다면?</span>
          <span className="result-cta__sub">와와는 늘 그 자리에 있어요</span>
        </div>
      </div>

      <div className="result-cta__actions">
        <button
          type="button"
          className="btn btn-primary result-cta__btn"
          onClick={handleShare}
          aria-label="결과 공유하기"
        >
          공유하기
        </button>
        <button
          type="button"
          className="btn btn-ghost result-cta__btn"
          onClick={onReset}
          aria-label="다시 뽑기 — 다른 질문으로"
        >
          다시 뽑기
        </button>
        {shareStatus && (
          <span className="result-cta__share-status" aria-live="polite">
            {shareStatus}
          </span>
        )}
        <button
          type="button"
          className="result-cta__btn-mini"
          onClick={onReshuffle}
          title="같은 질문으로 카드만 다시"
        >
          같은 질문으로 재셔플
        </button>
      </div>
    </div>
  );
}
