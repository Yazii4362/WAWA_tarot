import { Link } from "react-router-dom";
import { useSeo } from "../utils/seo";

const CONTACT_EMAIL = "image4362@gmail.com";
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "[와와타로] 문의"
)}`;

const TOPICS = [
  {
    icon: "🤝",
    title: "서비스 제휴 · 광고 문의",
    body: "와와타로와의 협업, 광고 게재, 콘텐츠 제안 등 제휴 관련 문의를 받습니다.",
  },
  {
    icon: "🛠️",
    title: "오류 제보",
    body: "화면이 깨지거나 이미지·카드가 보이지 않는 등 이용 중 발견한 문제를 알려 주세요.",
  },
  {
    icon: "💬",
    title: "콘텐츠 의견",
    body: "카드 해석이나 가이드 내용에 관한 제안, 오타, 고쳤으면 하는 점을 들려주세요.",
  },
  {
    icon: "🔒",
    title: "개인정보 관련 요청",
    body: "문의 과정에서 수집된 정보의 열람·정정·삭제를 원하시면 이메일로 요청해 주세요.",
  },
];

export function Contact() {
  useSeo({
    title: "문의하기 · 와와타로",
    description:
      "와와타로 문의하기 페이지입니다. 서비스 제휴·광고, 오류 제보, 콘텐츠 의견은 image4362@gmail.com으로 보내 주세요.",
    path: "/contact",
  });

  return (
    <div className="doc">
      <header className="doc-hero">
        <span className="doc-hero__eyebrow">✉️ 와와타로 문의</span>
        <h1>문의하기</h1>
        <p className="doc-hero__lead">
          서비스 제휴와 광고, 오류 제보, 콘텐츠에 대한 의견을 이메일 한 곳에서
          받고 있습니다. 와와는 이메일 확인 후 순차적으로 답장을 드립니다.
        </p>
      </header>

      <section className="contact-mail">
        <div className="contact-mail__icon" aria-hidden="true">
          📮
        </div>
        <div className="contact-mail__body">
          <span className="contact-mail__label">문의 이메일</span>
          <a href={MAILTO} className="contact-mail__address">
            {CONTACT_EMAIL}
          </a>
          <p>
            메일 앱이 열리지 않는다면 위 주소를 복사해 사용 중인 이메일에서
            보내 주세요.
          </p>
        </div>
        <a href={MAILTO} className="btn btn-primary contact-mail__cta">
          메일 쓰기
        </a>
      </section>

      <section className="doc-block">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            📌
          </span>
          <h2>이런 문의를 받습니다</h2>
        </div>
        <div className="contact-grid">
          {TOPICS.map((t) => (
            <article key={t.title} className="contact-card">
              <span className="contact-card__icon" aria-hidden="true">
                {t.icon}
              </span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="doc-block">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            🛠️
          </span>
          <h2>오류 제보 시 함께 적어 주세요</h2>
        </div>
        <div className="doc-prose">
          <p>
            빠르게 확인하려면 아래 내용을 함께 보내 주시면 큰 도움이 됩니다.
          </p>
          <ul className="doc-list doc-list--check">
            <li>문제가 생긴 페이지 주소(URL)</li>
            <li>사용 중인 기기와 브라우저 (예: iPhone Safari, Chrome, Edge)</li>
            <li>어떤 상황에서 문제가 생겼는지와 다시 재현하는 방법</li>
            <li>가능하면 화면 캡처 이미지</li>
          </ul>
        </div>
      </section>

      <section className="doc-block">
        <div className="doc-block__head">
          <span className="doc-block__badge" aria-hidden="true">
            ℹ️
          </span>
          <h2>안내</h2>
        </div>
        <div className="doc-prose">
          <ul className="doc-list">
            <li>
              와와타로는 회원가입과 로그인이 없으며, 문의는 이메일로만 받습니다.
            </li>
            <li>
              보내주신 이메일 주소와 내용은 답변 목적으로만 사용하며, 응대가 끝나면
              지체 없이 파기합니다. 자세한 내용은{" "}
              <Link to="/privacy">개인정보처리방침</Link>을 확인해 주세요.
            </li>
            <li>
              타로 리딩 결과에 대한 개별 해석 상담은 제공하지 않습니다. 대신{" "}
              <Link to="/guide">타로 가이드</Link>에서 스프레드와 카드 읽는 법을
              확인하실 수 있습니다.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
