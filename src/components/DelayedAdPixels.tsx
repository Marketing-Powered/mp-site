"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import useDelayedScriptLoad from "@/components/useDelayedScriptLoad";

/* After window load. Last of the third-party scripts, behind the Google tag
   and the chat widget. */
const PIXEL_QUIET_MS = 7000;
/* After a first interaction: behind the Google tag and the chat widget. */
const PIXEL_SETTLE_MS = 3000;

export default function DelayedAdPixels({
  linkedInPartnerId,
  metaPixelId,
}: {
  linkedInPartnerId: string;
  metaPixelId: string;
}) {
  const shouldLoad = useDelayedScriptLoad(PIXEL_QUIET_MS, { settleMs: PIXEL_SETTLE_MS });
  const pathname = usePathname();
  const [linkedInReady, setLinkedInReady] = useState(false);
  const lastLinkedInPathname = useRef<string | null>(null);
  const [metaReady, setMetaReady] = useState(false);
  const lastTrackedPathname = useRef<string | null>(null);

  // The Insight script sends the initial page visit when it loads. Record
  // that route so client-side navigation sends only subsequent visits.
  useEffect(() => {
    const linkedInWindow = window as Window & { lintrk?: () => void };
    if (!linkedInReady || !pathname || !linkedInWindow.lintrk) return;
    if (lastLinkedInPathname.current === pathname) return;

    linkedInWindow.lintrk();
    lastLinkedInPathname.current = pathname;
  }, [linkedInReady, pathname]);

  // The root layout stays mounted during client-side navigation. Send one
  // PageView for the current route when the delayed pixel starts, and another
  // whenever the route changes after that.
  useEffect(() => {
    const pixelWindow = window as Window & { fbq?: (event: string, name: string) => void };
    if (!metaReady || !pathname || !pixelWindow.fbq) return;
    if (lastTrackedPathname.current === pathname) return;

    pixelWindow.fbq("track", "PageView");
    lastTrackedPathname.current = pathname;
  }, [metaReady, pathname]);

  if (!shouldLoad) return null;

  return (
    <>
      <Script id="linkedin-insight-init" strategy="lazyOnload">
        {`_linkedin_partner_id = "${linkedInPartnerId}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
window.lintrk = window.lintrk || function(a,b){(window.lintrk.q=window.lintrk.q||[]).push([a,b])};`}
      </Script>
      <Script
        id="linkedin-insight-loader"
        src="https://snap.licdn.com/li.lms-analytics/insight.min.js"
        strategy="lazyOnload"
        onReady={() => {
          lastLinkedInPathname.current = window.location.pathname;
          setLinkedInReady(true);
        }}
      />
      <Script id="meta-pixel" strategy="lazyOnload" onReady={() => setMetaReady(true)}>
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');`}
      </Script>
    </>
  );
}
