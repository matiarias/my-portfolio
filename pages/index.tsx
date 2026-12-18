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
import { contactLinks } from "@/data/contactLinks";
import { projects } from "@/data/projectsData";

const site = "https://matiasarias.vercel.app/";

export default function Home() {
  const { locale = "es" } = useRouter();
  const content = usePortfolioContent();
  const shareImage = site + "assets/andes-social" + (locale === "es" ? "-es" : "") + ".jpg";
  const canonicalUrl = locale === "en" ? site + "en" : site;
  const { title, description, imageAlt } = content.metadata;
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: locale,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: shareImage,
      width: 1200,
      height: 630,
      caption: imageAlt,
    },
    mainEntity: {
      "@type": "Person",
      "@id": site + "#matias-arias",
      name: "Matias Arias",
      jobTitle: content.role,
      url: site,
      sameAs: [contactLinks.github, contactLinks.linkedin],
    },
    hasPart: projects.map(({ id, links }) => ({
      "@type": "SoftwareSourceCode",
      name: content.projects.items[id].title,
      description: content.projects.items[id].description,
      codeRepository: links.github.url,
      author: { "@id": site + "#matias-arias" },
    })),
  };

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
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content="Matias Arias" />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
        />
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
        <meta property="og:site_name" content="Matias Arias" />
        <meta property="og:locale" content={locale === "es" ? "es_AR" : "en_US"} />
        <meta property="og:locale:alternate" content={locale === "es" ? "en_US" : "es_AR"} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={content.metadata.title} />
        <meta property="og:description" content={content.metadata.description} />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:alt" content={imageAlt} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={shareImage} />
        <meta name="twitter:image:alt" content={imageAlt} />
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
