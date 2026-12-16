import type { SpreadDefinition } from "../../data/spreads";

/**
 * Reading 페이지 상단 메타 헤더.
 * 스프레드 부제목 + 이름 + 설명을 컴팩트한 로우폴리 패널로 보여준다.
 */
export function ReadingHeader({ spread }: { spread: SpreadDefinition }) {
  return (
    <section className="hero reading-head">
      <span className="eyebrow">{spread.subtitle}</span>
      <h1>{spread.name}</h1>
      <p className="lead">{spread.description}</p>
      <div className="reading-head__meta" aria-label="리딩 정보">
        <span className="reading-head__chip">메이저 22장 핵심 덱</span>
        <span className="reading-head__chip">{spread.count}장 리딩</span>
        <span className="reading-head__chip">천사 × 악마 양면 해석</span>
      </div>
    </section>
  );
}
