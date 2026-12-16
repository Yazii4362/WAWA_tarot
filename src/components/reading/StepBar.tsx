import type { Phase } from "./types";

/**
 * 리딩 4단계 로우폴리 스텝 인디케이터.
 *   1. 질문 → 2. 셔플 → 3. 선택 → 4. 해석
 * 상단에 sticky 로 고정되어 지금 어느 단계인지 항상 보여준다.
 */
const STEPS = [
  { key: "ask", num: "1", label: "질문" },
  { key: "shuffle", num: "2", label: "셔플" },
  { key: "pick", num: "3", label: "선택" },
  { key: "result", num: "4", label: "해석" },
] as const;

function stepIndexForPhase(phase: Phase): number {
  switch (phase) {
    case "ask":
      return 0;
    case "shuffling":
      return 1;
    case "picking":
      return 2;
    default:
      return 3; // revealing · done
  }
}

export function StepBar({ phase }: { phase: Phase }) {
  const current = stepIndexForPhase(phase);

  return (
    <ol className="stepbar" aria-label="리딩 진행 단계">
      {STEPS.map((step, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li
            key={step.key}
            className={`stepbar__item is-${state}`}
            aria-current={i === current ? "step" : undefined}
          >
            <span className="stepbar__num">{step.num}.</span>
            <span className="stepbar__label">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
