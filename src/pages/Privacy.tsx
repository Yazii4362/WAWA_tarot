import { Link } from "react-router-dom";
import { useSeo } from "../utils/seo";

const CONTACT_EMAIL = "image4362@gmail.com";
const EFFECTIVE_DATE = "2026년 12월 16일";

export function Privacy() {
  useSeo({
    title: "개인정보처리방침 · 와와타로",
    description:
      "와와타로 개인정보처리방침입니다. 카드 선택과 질문은 브라우저에서만 처리되며 서버에 저장되지 않습니다. Google AdSense·Kakao AdFit 쿠키 안내와 문의처를 확인하세요.",
    path: "/privacy",
  });

  return (
    <div className="doc">
      <header className="doc-hero">
        <span className="doc-hero__eyebrow">🔒 와와타로 정책</span>
        <h1>개인정보처리방침</h1>
        <p className="doc-hero__lead">
          와와타로는 이용자의 질문과 마음을 함부로 다루지 않습니다. 어떤 정보를
          어떻게 다루는지 이 페이지에 투명하게 적어 두었습니다.
        </p>
        <p className="doc-hero__meta">시행일 · 최종 수정일 {EFFECTIVE_DATE}</p>
      </header>

      <section className="doc-block">
        <h2>1. 총칙</h2>
        <div className="doc-prose">
          <p>
            와와타로(이하 “서비스”)는 이용자의 개인정보를 소중하게 생각하며,{" "}
            <strong>「개인정보 보호법」</strong>을 비롯한 관련 법령을 준수합니다.
            본 개인정보처리방침은 서비스가 이용자의 정보를 어떤 항목으로, 어떤
            방식으로 처리하고 보호하는지 알려드립니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>2. 수집하는 정보 및 처리 방식</h2>
        <div className="doc-prose">
          <h3>① 회원가입·로그인 없음</h3>
          <p>
            서비스는 별도의 회원가입과 로그인 기능을 제공하지 않으며, 이름·전화번호
            등 이용자를 직접 식별할 수 있는 정보를 수집하지 않습니다.
          </p>

          <h3>② 카드 선택·질문·리딩 결과는 브라우저 안에서만 처리</h3>
          <p>
            이용자가 고른 카드, 입력한 질문, 그에 대한 천사와와·악마와와의 해석
            결과는 <strong>이용자의 브라우저(기기) 안에서만 처리</strong>됩니다.
            서버로 전송되지 않고 어디에도 저장되지 않으며, 페이지를 닫거나
            새로고침하면 사라집니다.
          </p>

          <h3>③ 문의 이메일</h3>
          <p>
            이용자가 문의하기를 통해 이메일을 보내는 경우, 이메일 주소와 문의
            내용은 답변 및 문의 응대 목적으로만 사용됩니다. 다른 목적으로
            이용하거나 제3자에게 제공하지 않습니다.
          </p>

          <h3>④ 접속 기록</h3>
          <p>
            서비스는 GitHub Pages를 통해 제공됩니다. 페이지에 접속하는 과정에서
            IP 주소, 브라우저 종류, 접속 시각 같은 기술적 기록이 호스팅 사업자
            (GitHub)에 의해 처리될 수 있습니다. 서비스 운영자는 개별 이용자를
            식별하기 위해 해당 기록을 수집하거나 별도로 보관하지 않습니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>3. 쿠키 및 제3자 광고</h2>
        <div className="doc-prose">
          <p>
            서비스는 무료로 운영되며, 운영 비용을 충당하기 위해 제3자 광고
            서비스(Google AdSense, Kakao AdFit)를 게재할 수 있습니다. 광고가
            게재되는 경우 다음 사항이 적용됩니다.
          </p>

          <h3>Google AdSense</h3>
          <p>
            Google 및 Google의 파트너는 쿠키를 사용하여 이용자의 이전 웹사이트
            방문 기록을 기반으로 광고를 게재할 수 있습니다. Google이 광고 쿠키를
            사용함으로써 Google과 그 파트너는 이용자의 사이트 방문 및 인터넷 사용
            기록을 바탕으로 맞춤형 광고를 표시할 수 있습니다. 이용자는{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google 광고 설정
            </a>
            에서 맞춤형 광고를 사용 중지할 수 있으며,{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aboutads.info
            </a>
            에서 제3자 광고 제공업체의 쿠키 사용을 차단할 수 있습니다. Google의
            쿠키 사용에 관한 자세한 내용은{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google 광고 기술 안내
            </a>
            를 참고하십시오.
          </p>

          <h3>Kakao AdFit</h3>
          <p>
            Kakao AdFit은 카카오가 제공하는 광고 서비스로, 광고 게재 과정에서
            카카오가 쿠키 또는 기기 정보를 처리할 수 있습니다. 자세한 내용은
            카카오의 개인정보처리방침을 참고하십시오.
          </p>

          <h3>광고 운영 원칙</h3>
          <p>
            서비스는 광고를 클릭하도록 유도하지 않으며, 콘텐츠 읽기를 방해하지
            않는 위치(리딩 결과 하단, 가이드 하단 등)에만 광고 영역을 배치합니다.
          </p>

          <h3>쿠키 설정 변경</h3>
          <p>
            이용자는 사용 중인 브라우저의 설정에서 쿠키 저장을 거부하거나 이미
            저장된 쿠키를 삭제할 수 있습니다. 쿠키를 차단해도 타로 리딩과 가이드
            이용에는 아무런 제한이 없습니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>4. 개인정보의 보유 및 파기</h2>
        <div className="doc-prose">
          <p>
            문의 이메일을 통해 수집된 정보는 응대 목적을 달성한 뒤 지체 없이
            파기합니다. 서비스는 리딩 질문과 결과 등 이용자의 입력 정보를 서버에
            보관하지 않으므로, 이에 대한 별도의 보유 기간은 없습니다. 전자적
            파일 형태의 정보는 복구할 수 없는 방법으로 삭제합니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>5. 이용자의 권리</h2>
        <div className="doc-prose">
          <p>
            이용자는 언제든지 자신의 개인정보에 대해 열람·정정·삭제·처리 정지를
            요청할 수 있습니다. 문의 이메일로 요청하시면 본인 확인 후 지체 없이
            조치합니다. 또한 브라우저의 쿠키 삭제·차단 설정이나 Google 광고
            설정을 통해 맞춤형 광고를 직접 해제할 수 있습니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>6. 아동의 개인정보</h2>
        <div className="doc-prose">
          <p>
            서비스는 만 14세 미만 아동을 주요 대상으로 하지 않으며, 아동의
            개인정보를 의도적으로 수집하지 않습니다. 보호자가 아동의 정보가 문의
            과정에서 수집되었다고 판단하는 경우 문의처로 연락해 주시면 즉시
            삭제합니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>7. 제3자 제공 및 처리 위탁</h2>
        <div className="doc-prose">
          <p>
            서비스는 이용자의 개인정보를 판매하거나 제3자에게 제공하지 않습니다.
            다만 광고 게재를 위해 Google 및 카카오가 각자의 방침에 따라 쿠키 등의
            정보를 처리할 수 있고, 서비스 제공을 위해 GitHub Pages 호스팅을
            이용합니다.
          </p>
        </div>
      </section>

      <section className="doc-block">
        <h2>8. 방침의 변경</h2>
        <div className="doc-prose">
          <p>
            본 방침은 법령이나 서비스 내용의 변경에 따라 개정될 수 있습니다. 개정
            시 본 페이지에 변경 내용과 시행일을 게시하며, 중요한 변경 사항은
            서비스 화면에 눈에 띄게 안내합니다.
          </p>
        </div>
      </section>

      <section className="doc-block doc-block--contact">
        <h2>9. 문의처</h2>
        <div className="doc-prose">
          <p>
            개인정보 처리와 관련한 문의나 불편 사항은 아래 이메일로 연락해
            주시기 바랍니다.
          </p>
          <p className="doc-contact-line">
            <span aria-hidden="true">✉️</span>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <p>
            서비스 이용 방법과 다른 안내는{" "}
            <Link to="/contact">문의하기</Link>, 이용 조건은{" "}
            <Link to="/terms">이용약관</Link>에서 확인할 수 있습니다.
          </p>
        </div>
      </section>
    </div>
  );
}
