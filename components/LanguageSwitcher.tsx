import { useRouter } from "next/router";

import { usePortfolioContent } from "@/hooks/usePortfolioContent";
import type { PortfolioLocale } from "@/types";

const LanguageSwitcher = () => {
  const router = useRouter();
  const content = usePortfolioContent();
  const activeLocale: PortfolioLocale = router.locale === "en" ? "en" : "es";

  const changeLanguage = (locale: PortfolioLocale) => {
    if (locale === activeLocale) return;

    void router.push(router.pathname, router.asPath.split("#")[0] + window.location.hash, {
      locale,
      scroll: false,
    });
  };

  return (
    <div role="group" aria-label={content.navigation.changeLanguage} className="lang-switch">
      {(["en", "es"] as PortfolioLocale[]).map((locale) => {
        const isActive = locale === activeLocale;

        return (
          <button
            key={locale}
            type="button"
            onClick={() => changeLanguage(locale)}
            aria-pressed={isActive}
            className="lang-option"
          >
            {locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
