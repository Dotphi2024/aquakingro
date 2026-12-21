"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { waitForGlobal } from "@/lib/legacy";

export default function LegacyPlugins() {
  const pathname = usePathname();
  const [jqueryReady, setJqueryReady] = useState(false);
  const [migrateReady, setMigrateReady] = useState(false);
  const [bootstrapReady, setBootstrapReady] = useState(false);
  const [uiReady, setUiReady] = useState(false);

  // Re-init AOS and Fancybox whenever route changes or plugins load
  useEffect(() => {
    const cancel = waitForGlobal(
      (w) => Boolean(w.AOS && w.jQuery),
      (w) => {
        w.AOS?.init({
          easing: "ease",
          once: true,
        });
        w.AOS?.refreshHard?.();
        try {
          w.jQuery?.(".lightbox-image").fancybox?.();
          w.jQuery?.(".play-video-popup").fancybox?.();
        } catch {
          // Fancybox may not exist on pages without lightbox links
        }
        document.body.classList.add("preloader-deactive");
      }
    );
    return cancel;
  }, [pathname]);

  return (
    <>
      <Script src="/assets/js/modernizr.js" strategy="afterInteractive" />
      <Script
        src="/assets/js/jquery-3.6.0.min.js"
        strategy="afterInteractive"
        onLoad={() => setJqueryReady(true)}
      />
      {jqueryReady && (
        <Script
          src="/assets/js/jquery-migrate-3.3.2.min.js"
          strategy="afterInteractive"
          onLoad={() => setMigrateReady(true)}
        />
      )}
      {migrateReady && (
        <Script
          src="/assets/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
          onLoad={() => setBootstrapReady(true)}
        />
      )}
      {bootstrapReady && (
        <Script
          src="/assets/js/jquery-ui.min.js"
          strategy="afterInteractive"
          onLoad={() => setUiReady(true)}
        />
      )}
      {uiReady && (
        <Script
          src="/assets/js/plugincollection.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
