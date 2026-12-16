import { useEffect } from "react";

/**
 * 광고 슬롯 — Google AdSense 또는 Kakao AdFit 광고 코드를 바로 끼울 수 있는 자리.
 *
 * 환경변수(.env / GitHub Actions Variables)로 광고 단위를 설정하면 자동으로
 * 스크립트와 <ins> 태그를 렌더링한다. 설정하지 않은 동안에는 아무 내용 없는
 * 컨테이너만 두고( CSS :empty 로 숨김 ) 가짜 광고처럼 보이는 요소를 만들지 않는다.
 *
 *  - AdSense: VITE_ADSENSE_CLIENT (ca-pub-...), VITE_ADSENSE_SLOT (숫자 슬롯 ID)
 *  - AdFit  : VITE_ADFIT_UNIT (DAN-...)
 */
const ADSENSE_CLIENT = String(
  import.meta.env.VITE_ADSENSE_CLIENT ?? ""
).trim();
const ADSENSE_SLOT = String(import.meta.env.VITE_ADSENSE_SLOT ?? "").trim();
const ADFIT_UNIT = String(import.meta.env.VITE_ADFIT_UNIT ?? "").trim();

interface AdSlotProps {
  /** 광고 위치 구분용 식별자 (예: "reading-result", "guide") */
  slotId: string;
  className?: string;
}

export function AdSlot({ slotId, className }: AdSlotProps) {
  const useAdsense = ADSENSE_CLIENT !== "" && ADSENSE_SLOT !== "";
  const useAdfit = !useAdsense && ADFIT_UNIT !== "";

  useEffect(() => {
    if (!useAdsense) return;
    if (typeof document === "undefined") return;

    if (!document.querySelector("script[data-wawa-adsense]")) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
      script.setAttribute("data-wawa-adsense", "true");
      document.head.appendChild(script);
    }

    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      // 광고 스크립트가 아직 준비되지 않은 경우 조용히 넘어간다.
    }
  }, [useAdsense]);

  useEffect(() => {
    if (!useAdfit) return;
    if (typeof document === "undefined") return;

    if (!document.querySelector("script[data-wawa-adfit]")) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://t1.daumcdn.net/kas/static/ba.min.js";
      script.setAttribute("data-wawa-adfit", "true");
      document.body.appendChild(script);
    }
  }, [useAdfit]);

  return (
    <aside
      className={`ad-slot${className ? ` ${className}` : ""}`}
      data-ad-slot={slotId}
      aria-label="광고 영역"
    >
      {useAdsense ? (
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={ADSENSE_SLOT}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : useAdfit ? (
        <ins
          className="kakao_ad_area"
          style={{ display: "none" }}
          data-ad-unit={ADFIT_UNIT}
          data-ad-width="320"
          data-ad-height="100"
        />
      ) : null}
    </aside>
  );
}
