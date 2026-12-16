import { Link } from "react-router-dom";
import { useSeo } from "../utils/seo";

const CONTACT_EMAIL = "image4362@gmail.com";
const EFFECTIVE_DATE = "2026년 12월 16일";

export function Terms() {
  useSeo({
    title: "이용약관 및 면책조항 · 와와타로",
    description:
      "와와타로 이용약관과 면책조항입니다. 타로 리딩은 자기성찰과 엔터테인먼트 목적이며 의료·법률·투자 조언이 아닙니다. 서비스 이용 조건과 지식재산권 안내를 확인하세요.",
    path: "/terms",
  });

  return (
    <div className="doc">
      <header className="doc-hero">
        <span className="doc-hero__eyebrow">📜 와와타로 약관</span>
        <h1>이용약관 및 면책조항</h1>
        <p className="doc-hero__lead">
          와와타로를 이용하기 전에 꼭 읽어 주십시오. 와와는 점쟁이가 아니라
          카드를 읽어 주는 캐릭터입니다.
        </p>
        <p className="doc-hero__meta">시행일 · 최종 수정일 {EFFECTIVE_DATE}</p>
      </header>

      <section className="doc-block">
        <h2>제1조 (목적)</h2>
        <div className="doc-prose">
          <p>
            본 약관은 와와타로(이하 “서비스”)가 제공하는 타로 리딩, 타로 가이드
            및 관련 콘텐츠의 이용 조건과 절차, 이용자와 서비스 운영자의 권리·의무
            및 책임 사항을 정하는 것을 목적으로 합니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>제2조 (정의)</h2>
        <div className="doc-prose">
          <ul className="doc-list">
            <li>
              <strong>“서비스”</strong>란 와와타로 웹사이트와 서비스가 제공하는
              모든 기능 및 콘텐츠를 말합니다.
            </li>
            <li>
              <strong>“이용자”</strong>란 서비스에 접속하여 리딩, 가이드 등의
              기능을 이용하는 사람을 말합니다.
            </li>
            <li>
              <strong>“리딩 결과”</strong>란 이용자가 고른 카드와 질문을 바탕으로
              천사와와와 악마와와가 보여주는 해석 콘텐츠를 말합니다.
            </li>
          </ul>
        </div>
      </section>

      <section className="doc-block">
        <h2>제3조 (약관의 효력 및 변경)</h2>
        <div className="doc-prose">
          <p>
            본 약관은 서비스 화면에 게시함으로써 효력이 발생합니다. 운영자는
            필요에 따라 약관을 개정할 수 있으며, 개정 시 적용 일자와 개정 사유를
            명시하여 사전에 공지합니다. 공지 이후 서비스를 계속 이용하는 경우
            개정 약관에 동의한 것으로 봅니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>제4조 (서비스의 제공 및 변경)</h2>
        <div className="doc-prose">
          <p>
            서비스는 무료로 이용할 수 있는 타로 리딩(원카드·쓰리 카드·러브
            스프레드·파이브 카드), 카테고리별 추천 질문, 타로 가이드와 메이저
            아르카나 도감 콘텐츠를 제공합니다. 운영자는 서비스의 내용을 변경하거나
            새로운 기능을 추가할 수 있으며, 무료 서비스의 특성상 운영상 필요한
            경우 사전 통지 없이 일부 기능을 변경하거나 중단할 수 있습니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>제5조 (이용자의 의무)</h2>
        <div className="doc-prose">
          <p>이용자는 다음 행위를 하여서는 안 됩니다.</p>
          <ul className="doc-list">
            <li>관련 법령 또는 공공질서에 위배되는 목적으로 서비스를 이용하는 행위</li>
            <li>
              서비스의 정상적인 운영을 방해하거나 서버·네트워크에 과도한 부하를
              주는 행위
            </li>
            <li>
              서비스의 콘텐츠·디자인·이미지를 무단으로 복제·배포·수정하거나
              상업적으로 이용하는 행위
            </li>
            <li>
              타인의 명예를 훼손하거나 타인의 권리를 침해하는 내용을 서비스에
              입력·전송하는 행위
            </li>
            <li>자동화된 수단으로 리딩을 대량 생성하거나 수집하는 행위</li>
          </ul>
        </div>
      </section>

      <section className="doc-block doc-block--emphasis">
        <h2>제6조 (면책조항 및 이용 안내)</h2>
        <div className="doc-prose">
          <ul className="doc-list doc-list--notice">
            <li>
              서비스의 타로 리딩과 가이드 콘텐츠는{" "}
              <strong>자기성찰과 여가·오락(엔터테인먼트) 목적</strong>으로
              제공됩니다.
            </li>
            <li>
              리딩 결과는 <strong>의료, 법률, 투자, 재정, 정신건강 등에 관한
              전문적 조언이나 진단이 아닙니다.</strong> 건강·법률·금융 등 중요한
              결정이 필요한 경우 반드시 해당 분야의 자격을 갖춘 전문가와
              상담하십시오.
            </li>
            <li>
              와와는 점쟁이가 아니라 카드를 읽어 주는 캐릭터이며, 서비스는 리딩
              결과의 정확성·완전성·특정 목적에의 적합성을 보증하지 않습니다.
            </li>
            <li>
              리딩 결과는 참고 자료일 뿐이며, 이를 바탕으로 이용자가 내린 결정과
              그 결과에 대한 책임은 이용자 본인에게 있습니다.
            </li>
            <li>
              서비스는 이용자와 제3자 사이에 발생한 분쟁, 외부 링크·광고를 통해
              제공되는 제3자 서비스의 내용에 대해 책임을 지지 않습니다.
            </li>
            <li>
              천재지변, 시스템 장애, 호스팅 사업자의 서비스 중단 등 운영자의
              합리적인 통제를 벗어난 사유로 서비스를 제공하지 못하는 경우 책임을
              지지 않습니다.
            </li>
          </ul>

          <div className="doc-callout">
            <span className="doc-callout__icon" aria-hidden="true">
              🫧
            </span>
            <p>
              지금 정서적으로 힘든 시기를 겪고 있거나 위기 상황이라면 혼자 견디지
              말고 전문 기관의 도움을 받으시길 바랍니다. 자살예방 상담전화{" "}
              <strong>109</strong>, 정신건강 상담전화 <strong>1577-0199</strong>
              에서 상담을 받을 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="doc-block">
        <h2>제7조 (지식재산권)</h2>
        <div className="doc-prose">
          <p>
            서비스가 제작·제공하는 캐릭터(천사와와·악마와와), 카드 이미지, 문구,
            가이드 텍스트, 디자인, 로고 등에 대한 저작권과 기타 지식재산권은
            서비스 운영자에게 귀속됩니다. 이용자는 운영자의 사전 허락 없이 이를
            복제·배포·전송·수정하거나 상업적으로 이용할 수 없습니다. 다만 개인적인
            범위에서 리딩 결과를 공유하는 것은 허용합니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>제8조 (광고 및 제3자 서비스)</h2>
        <div className="doc-prose">
          <p>
            서비스는 운영 비용을 충당하기 위해 제3자 광고(Google AdSense, Kakao
            AdFit 등)를 게재할 수 있습니다. 광고의 내용과 광고를 통한 거래는 광고
            제공자와 이용자 사이의 문제이며, 운영자는 이에 대해 책임을 지지
            않습니다. 서비스가 안내하는 외부 링크의 내용도 각 사업자의 약관과
            방침을 따릅니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>제9조 (준거법 및 분쟁 해결)</h2>
        <div className="doc-prose">
          <p>
            본 약관은 대한민국 법률에 따라 규율되고 해석됩니다. 서비스 이용과
            관련하여 분쟁이 발생한 경우 운영자와 이용자는 성실히 협의하여 해결하도록
            노력하며, 협의가 이루어지지 않는 경우 대한민국 법원의 관할에 따릅니다.
          </p>
        </div>
      </section>

      <section className="doc-block doc-block--contact">
        <h2>제10조 (문의처)</h2>
        <div className="doc-prose">
          <p>본 약관에 관한 문의는 아래 이메일로 연락해 주시기 바랍니다.</p>
          <p className="doc-contact-line">
            <span aria-hidden="true">✉️</span>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <p>
            개인정보 처리에 관한 안내는{" "}
            <Link to="/privacy">개인정보처리방침</Link>, 서비스 이용 문의는{" "}
            <Link to="/contact">문의하기</Link>에서 확인할 수 있습니다.
          </p>
        </div>
      </section>
    </div>
  );
}
