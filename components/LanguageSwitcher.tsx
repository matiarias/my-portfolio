import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";

import { usePortfolioContent } from "@/hooks/usePortfolioContent";
import type { PortfolioLocale } from "@/types";

const LanguageSwitcher = () => {
  const router = useRouter();
  const content = usePortfolioContent();
  const activeLocale: PortfolioLocale = router.locale === "en" ? "en" : "es";
  const previousLocale = useRef(activeLocale);
  const [sweep, setSweep] = useState(0);

  useEffect(() => {
    if (previousLocale.current === activeLocale) return;

    previousLocale.current = activeLocale;
    setSweep((count) => count + 1);
  }, [activeLocale]);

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
        const swept = isActive && sweep > 0;

        return (
          <button
            key={locale}
            type="button"
            onClick={() => changeLanguage(locale)}
            aria-pressed={isActive}
            className={swept ? "lang-option lang-option--sweep" : "lang-option"}
          >
            {locale.toUpperCase()}
            {swept && <span className="lang-sweep" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
