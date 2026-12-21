"use client";

import Script from "next/script";

export default function ElfsightReviews() {
  return (
    <>
      <Script
        src="https://static.elfsight.com/platform/platform.js"
        strategy="afterInteractive"
      />
      <div className="elfsight-app-b83f540b-ef45-4950-90aa-817d444a0421"></div>
    </>
  );
}
