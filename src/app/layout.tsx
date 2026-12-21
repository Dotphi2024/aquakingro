import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LegacyPlugins from "@/components/LegacyPlugins";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Welcome to Aquaking - RO-TECHNOLOGY | Aquakingro.com",
  icons: {
    icon: "/assets/img/fav/aa.svg",
    shortcut: "/assets/img/fav/aa.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.3/font/bootstrap-icons.css"
        />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link href="/assets/css/style.css" rel="stylesheet" />
      </head>
      <body>
        <div className="wrapper home-default-wrapper">
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </div>
        <LegacyPlugins />
      </body>
    </html>
  );
}
