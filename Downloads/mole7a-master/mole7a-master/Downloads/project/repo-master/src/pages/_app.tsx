import "@/styles/globals.css";
import ThemeProvider from "@/ThemeProvider";
import type { AppProps } from "next/app";
import { RecoilRoot } from 'recoil';
import Layout from "./Layout";
import Head from "next/head";

export default function App({ Component, pageProps, router }: AppProps) {


    const defaultTitle = "الموقع الالكتروني لكنيسة العذراء القديسة مريم بالمليحة";
  const siteUrl = "https://stmarychurch-elmoleha.vercel.app";
    const shareVersion = "3";
    const defaultImage = `${siteUrl}/social-preview.jpg?v=${shareVersion}`;
    const routePath = router.asPath.split(/[?#]/, 1)[0].replace(/\/+$/, "");
    const canonicalUrl = `${siteUrl}${routePath}`;
    const shareUrl = `${canonicalUrl}?share=${shareVersion}`;
    const defaultDescription = "الموقع الرسمي لكنيسة السيدة العذراء مريم بالمليحة.";
  return   <>    <Head>
        {/* Default title (will be replaced if page sets one) */}
        <title>{defaultTitle}</title>
 
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={defaultTitle} />
        <meta property="og:title" content={defaultTitle} />
        <meta property="og:description" content={defaultDescription} />
        <meta property="og:image" content={defaultImage} />
        <meta property="og:image:secure_url" content={defaultImage} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={defaultTitle} />
        <meta property="og:url" content={shareUrl} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={defaultTitle} />
        <meta name="twitter:description" content={defaultDescription} />
        <meta name="twitter:image" content={defaultImage} />
        <meta name="twitter:image:alt" content={defaultTitle} />
      </Head><RecoilRoot> <ThemeProvider><Layout><Component {...pageProps} /></Layout></ThemeProvider></RecoilRoot></>;
}
