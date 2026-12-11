import { contactLinks } from "@/data/contactLinks";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AiOutlineClose, AiOutlineMail, AiOutlineMenu } from "react-icons/ai";
import { BsGithub, BsLinkedin } from "react-icons/bs";

import { usePortfolioContent } from "@/hooks/usePortfolioContent";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const NavBar = () => {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("#home");
  const [nav, setNav] = useState(false);
  const restoreScrollPosition = useRef(true);
  const content = usePortfolioContent();

  const closeNav = useCallback(() => {
    restoreScrollPosition.current = true;
    setNav(false);
  }, []);
  const toggleNav = useCallback(() => setNav((previous) => !previous), []);

  const handleNavigation = useCallback(() => {
    restoreScrollPosition.current = false;
    setNav(false);
  }, []);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktopViewport.matches) closeNav();
    };

    desktopViewport.addEventListener("change", closeOnDesktop);

    return () => desktopViewport.removeEventListener("change", closeOnDesktop);
  }, [closeNav]);

  useIsomorphicLayoutEffect(() => {
    if (!nav) return;

    const scrollY = window.scrollY;
    const { overflow: previousHtmlOverflow } = document.documentElement.style;
    const {
      overflow: previousBodyOverflow,
      position: previousBodyPosition,
      top: previousBodyTop,
      width: previousBodyWidth,
    } = document.body.style;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.width = previousBodyWidth;

      if (restoreScrollPosition.current) {
        const previousScrollBehavior = document.documentElement.style.scrollBehavior;

        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo({ left: 0, top: scrollY, behavior: "auto" });
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
      }

      restoreScrollPosition.current = true;
    };
  }, [nav]);

  const navLinks = content.navigation.links;
  useEffect(() => {
    const sections = navLinks.map((link) => document.querySelector(link.href));
    const update = () => {
      const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(
        last
          ? "#contact"
          : navLinks[
              sections.reduce<number>(
                (idx, section, i) =>
                  section && section.getBoundingClientRect().top <= 120 ? i : idx,
                0,
              )
            ].href,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [navLinks]);
  useIsomorphicLayoutEffect(() => {
    if (!nav) return;
    const modal = dialog.current;
    modal?.showModal();
    const opener = trigger.current;
    return () => {
      modal?.close();
      opener?.focus({ preventScroll: true });
    };
  }, [nav]);

  return (
    <nav
      className="fixed left-0 top-0 z-[100] h-16 w-full border-b border-lake-mist/20 bg-lake-ink/95"
      aria-label={content.navigation.primaryLabel}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-end px-5 md:justify-between md:px-10">
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={active === href ? "location" : undefined}
                className="nav-items text-base text-lake-ivory"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            ref={trigger}
            onClick={toggleNav}
            className="rounded-full p-2 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist md:hidden"
            aria-label={nav ? content.navigation.closeMenu : content.navigation.openMenu}
            aria-controls="mobile-navigation"
            aria-expanded={nav}
          >
            <AiOutlineMenu size={28} />
          </button>
        </div>
      </div>

      {nav && (
        <dialog
          ref={dialog}
          aria-label={content.navigation.mobileLabel}
          onCancel={closeNav}
          className="fixed inset-0 m-0 max-h-none max-w-none w-full h-[100dvh] bg-transparent text-lake-ivory backdrop:bg-lake-ink/85 md:hidden"
          onClick={closeNav}
        >
          <div
            id="mobile-navigation"

            aria-label={content.navigation.mobileLabel}
            className="flex h-[100dvh] w-[min(22rem,88vw)] flex-col overflow-y-auto border-r border-lake-mist/20 bg-lake-ink/90 backdrop-blur-xl px-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative flex h-20 items-center justify-end">
              <button
                type="button"
                onClick={closeNav}
                className="rounded-full border border-lake-mist/20 p-2 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
                aria-label={content.navigation.closeMenu}
              >
                <AiOutlineClose size={24} />
              </button>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-lake-peach via-lake-mist/60 to-transparent"
              />
            </div>

            <ul className="mt-8 flex flex-col gap-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active === href ? "location" : undefined}
                    onClick={handleNavigation}
                    className="block border-l-2 border-transparent aria-[current=location]:border-lake-peach rounded-r-lg px-4 py-3 text-lg uppercase tracking-[0.08em] text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div
              aria-hidden="true"
              className="mt-auto h-px w-full bg-gradient-to-r from-lake-peach via-lake-mist/60 to-transparent"
            />

            <div className="flex items-center gap-3 py-8">
              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={content.social.linkedin}
                className="rounded-full border border-lake-mist/30 bg-lake-surface p-3 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
              >
                <BsLinkedin size={20} />
              </a>

              <a
                href={contactLinks.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={content.social.github}
                className="rounded-full border border-lake-mist/30 bg-lake-surface p-3 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
              >
                <BsGithub size={20} />
              </a>

              <a
                href={contactLinks.email}
                aria-label={content.social.email}
                className="rounded-full border border-lake-mist/30 bg-lake-surface p-3 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
              >
                <AiOutlineMail size={20} />
              </a>
            </div>
          </div>
        </dialog>
      )}
    </nav>
  );
};

export default NavBar;
