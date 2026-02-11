"use client";

import { Toaster } from "@/components/ui/toaster";
import { GoogleTagManager } from "@next/third-parties/google";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";

dayjs.extend(buddhistEra);

export default function RootClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = `${pathname}${searchParams.toString() ? "?" + searchParams.toString() : ""}`;
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("config", "G-Y2406CZ0K9", {
        page_path: url,
      });
    }
  }, [pathname, searchParams]);

  return (
    <>
      {/* Google Analytics Script */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=G-Y2406CZ0K9`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-Y2406CZ0K9');
          `}
      </Script>
      <GoogleTagManager gtmId="GTM-MK6SMH3K" />

      {/* Ahrefs Script */}
      <Script
        src={`https://analytics.ahrefs.com/analytics.js`}
        data-key="2OusMB+GjiVtTK6Nqlr0dw"
        defer={true}
      />

      {/* Hotjar Script */}
      <Script id="hotjar-tracking" strategy="afterInteractive">
        {`
          (function (c, s, q, u, a, r, e) {
              c.hj=c.hj||function(){(c.hj.q=c.hj.q||[]).push(arguments)};
              c._hjSettings = { hjid: a };
              r = s.getElementsByTagName('head')[0];
              e = s.createElement('script');
              e.async = true;
              e.src = q + c._hjSettings.hjid + u;
              r.appendChild(e);
          })(window, document, 'https://static.hj.contentsquare.net/c/csq-', '.js', 5250058);
        `}
      </Script>
      <Toaster />
      {children}
    </>
  );
}
