import type { TarotCard } from "../data/tarotCards";
import { majorArcana } from "../data/tarotCards";

export interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 기본 뽑기 덱 — 메이저 아르카나 22장 핵심 덱.
 * 78장 전체 덱 대신 인생의 큰 흐름을 담은 22장만 사용해 한 장의 해석 밀도를 높인다.
 */
export function drawCards(
  count: number,
  options?: { allowReversed?: boolean }
): DrawnCard[] {
  const allowReversed = options?.allowReversed ?? true;
  const deck = shuffle(majorArcana).slice(0, count);
  return deck.map((card) => ({
    card,
    reversed: allowReversed ? Math.random() < 0.5 : false,
  }));
}

export function buildPickPool(
  spreadCount: number,
  options?: { poolSize?: number; allowReversed?: boolean }
): DrawnCard[] {
  const poolSize =
    options?.poolSize ??
    Math.min(majorArcana.length, Math.max(spreadCount + 4, 7));
  return drawCards(poolSize, { allowReversed: options?.allowReversed });
}
