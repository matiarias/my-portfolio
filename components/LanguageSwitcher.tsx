import { useRouter } from "next/router";

import { usePortfolioContent } from "@/hooks/usePortfolioContent";
import type { PortfolioLocale } from "@/types";

const LanguageSwitcher = () => {
  const router = useRouter();
  const content = usePortfolioContent();
  const activeLocale: PortfolioLocale = router.locale === "es" ? "es" : "en";

  const changeLanguage = (locale: PortfolioLocale) => {
    if (locale === activeLocale) return;

    void router.push(router.pathname, router.asPath.split("#")[0] + window.location.hash, {
      locale,
      scroll: false,
    });
  };

  return (
    <div
      role="group"
      aria-label={content.navigation.changeLanguage}
      className="inline-flex overflow-hidden rounded-full border border-lake-mist/25 bg-lake-surface p-1 text-xs font-bold tracking-[0.12em]"
    >
      {(["en", "es"] as PortfolioLocale[]).map((locale) => {
        const isActive = locale === activeLocale;

        return (
          <button
            key={locale}
            type="button"
            onClick={() => changeLanguage(locale)}
            aria-pressed={isActive}
            className={`rounded-full min-w-11 min-h-11 transition focus-visible:outline-lake-ivory focus-visible:outline-offset-0 ${isActive ? "bg-lake-peach text-lake-ink" : "text-lake-muted hover:bg-lake-mist/10 hover:text-lake-mist"}`}
          >
            {locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
