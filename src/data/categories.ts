/**
 * 와와타로 카테고리 IA
 * 4개 카테고리: 연애, 학교·진로, 마음, 오늘의 운세
 * 각 질문은 메이저 22장 핵심 덱 + 천사(강점·기회) / 악마(리스크·주의점) 양면 리딩으로 풀어진다.
 */

export type CategoryId = "love" | "career" | "mind" | "today";

export interface CategoryQuestion {
  id: string;
  label: string;
  hint?: string;
}

export interface Category {
  id: CategoryId;
  emoji: string;
  name: string;
  tagline: string;
  description: string;
  /** 카드 톤(악센트 색) */
  accent: "pink" | "amber" | "sky" | "violet";
  questions: CategoryQuestion[];
}

export const categories: Category[] = [
  {
    id: "love",
    emoji: "💖",
    name: "연애",
    tagline: "마음의 결을 다시 한 번",
    description:
      "그 사람의 마음이 궁금할 때, 답을 기다리기 전에 와와가 먼저 들여다봅니다.",
    accent: "pink",
    questions: [
      {
        id: "love-think",
        label: "그 사람도 내 생각할까?",
        hint: "그 사람 마음속에 내 자리가 어디쯤인지",
      },
      {
        id: "love-send",
        label: "먼저 연락해도 될까?",
        hint: "보내려는 그 메시지, 지금이 맞는 타이밍인지",
      },
      {
        id: "love-serious",
        label: "썸에서 연인으로 갈 수 있을까?",
        hint: "지금 이 관계, 다음 단계로 이어질 흐름인지",
      },
      {
        id: "love-reunion",
        label: "재회 가능성 있을까?",
        hint: "끝났다고 생각한 인연, 정말 끝난 건지",
      },
    ],
  },
  {
    id: "career",
    emoji: "🎓",
    name: "학교·진로",
    tagline: "오늘의 무대 위에서",
    description:
      "면접·발표·시험·이직 — 결과 앞에서 흔들릴 때 와와가 카드로 잠깐 짚어 줍니다.",
    accent: "amber",
    questions: [
      {
        id: "career-present",
        label: "오늘 면접·발표 잘 풀릴까?",
        hint: "오늘 무대에서 내 강점이 잘 드러날지",
      },
      {
        id: "career-apply",
        label: "이 회사·팀 지원해도 될까?",
        hint: "지원 전에 카드가 짚어 주는 나와 맞는 곳인지",
      },
      {
        id: "career-switch",
        label: "이직·전환 타이밍일까?",
        hint: "지금 움직일 때인지, 조금 더 준비할 때인지",
      },
      {
        id: "career-exam",
        label: "이번 시험·과제 흐름 어때?",
        hint: "지금 컨디션과 남은 준비의 흐름",
      },
    ],
  },
  {
    id: "mind",
    emoji: "☁️",
    name: "마음",
    tagline: "지금 내가 나에게",
    description:
      "이유 없이 마음이 흔들릴 때. 와와가 카드 한 장 위에 당신의 마음을 비춰 봅니다.",
    accent: "sky",
    questions: [
      {
        id: "mind-miss",
        label: "지금 내가 놓치고 있는 건?",
        hint: "분명히 있는데 지금은 안 보이는 것",
      },
      {
        id: "mind-decision",
        label: "이 결정 후회 안 할까?",
        hint: "고민 중인 그 결정, 어떤 시선으로 볼지",
      },
      {
        id: "mind-need",
        label: "오늘 나에게 필요한 한 마디",
        hint: "지금의 나에게 카드가 건네는 한 줄",
      },
    ],
  },
  {
    id: "today",
    emoji: "🎴",
    name: "오늘의 운세",
    tagline: "오늘 하루치 한 마디",
    description:
      "특별한 고민이 없어도 괜찮아요. 오늘이 어떤 날인지 와와에게 한 번 물어봅니다.",
    accent: "violet",
    questions: [
      {
        id: "today-day",
        label: "오늘 하루 총운과 조심할 변수",
        hint: "오늘의 흐름과 미리 살펴야 할 변수",
      },
      {
        id: "today-chance",
        label: "오늘 붙잡아야 할 기회",
        hint: "오늘 지나치지 말고 잡아야 할 한 가지",
      },
      {
        id: "today-word",
        label: "오늘의 한마디",
        hint: "오늘 마음에 새겨 둘 한 줄",
      },
      {
        id: "today-lucky",
        label: "오늘의 행운 아이템",
        hint: "오늘 함께해 주는 색·숫자·방향",
      },
    ],
  },
];

export const getCategory = (id: string): Category | undefined =>
  categories.find((c) => c.id === id);

export const getQuestion = (
  catId: string,
  questionId: string
): CategoryQuestion | undefined =>
  getCategory(catId)?.questions.find((q) => q.id === questionId);
