import Script from "next/script";

/** VNOC Analytics — hostname-based so one component works on every alias. */
export default function VnocAnalytics() {
  return (
    <Script id="vnoc-analytics" strategy="afterInteractive">
      {`(function(){
    if (window.__vnocLoaded) return; window.__vnocLoaded = true;
    var d = location.hostname.replace(/^www\\./, "");
    if (d === "analytics.vnoc.com") return;
    var s = document.createElement("script");
    s.src = "https://analytics.vnoc.com/tracker.js";
    s.defer = true;
    s.setAttribute("data-endpoint", "https://analytics.vnoc.com");
    s.setAttribute("data-domain", d);
    document.head.appendChild(s);
  })();`}
    </Script>
  );
}
