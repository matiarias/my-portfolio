import { useRouter } from "next/router";

import { useLocalTime } from "@/hooks/useLocalTime";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  const content = usePortfolioContent();
  const locale = useRouter().locale === "en" ? "en" : "es";
  const localTime = useLocalTime(locale);

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-id">
          <span className="site-footer-name">Matias Carlos Arias / {content.role}</span>
          <span className="site-footer-place">
            {content.hero.location} · UTC−3
            {localTime && (
              <>
                {" · "}
                <span className="sr-only">{content.contact.localTimeLabel}: </span>
                <span className="site-footer-time">{localTime}</span>
              </>
            )}
          </span>
        </div>

        <a className="action" href="#home">
          {content.navigation.links[0].label} <span aria-hidden="true">↑</span>
        </a>

        <span>© {year}</span>
      </div>
    </footer>
  );
};

export default Footer;
