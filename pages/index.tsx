import Head from "next/head";
import { useRouter } from "next/router";

import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Experience from "@/components/Experience";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

export default function Home() {
  const { locale = "es" } = useRouter();
  const content = usePortfolioContent();
  const shareImage =
    "https://matiasarias.vercel.app/assets/andes-social" + (locale === "es" ? "-es" : "") + ".jpg";
  const canonicalUrl =
    locale === "en" ? "https://matiasarias.vercel.app/en" : "https://matiasarias.vercel.app/";

  return (
    <>
      <Head>
        <link
          rel="preload"
          as="image"
          href="/assets/andes.webp"
          media="(width > 900px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/andes-small.webp"
          media="(width <= 900px)"
          fetchPriority="high"
        />
        <title>{content.metadata.title}</title>
        <meta name="description" content={content.metadata.description} />
        <meta name="keywords" content={content.metadata.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#101923" />
        <link rel="icon" href="/favicon.png" sizes="180x180" type="image/png" />
        <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://matiasarias.vercel.app/en" />
        <link rel="alternate" hrefLang="es" href="https://matiasarias.vercel.app/" />
        <link rel="alternate" hrefLang="x-default" href="https://matiasarias.vercel.app/" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={content.metadata.title} />
        <meta property="og:description" content={content.metadata.description} />
        <meta property="og:image" content={shareImage} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={canonicalUrl} />
        <meta property="twitter:title" content={content.metadata.title} />
        <meta property="twitter:description" content={content.metadata.description} />
        <meta property="twitter:image" content={shareImage} />
      </Head>

      <a className="skip" href="#home">
        {content.navigation.skip}
      </a>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
