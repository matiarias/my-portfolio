import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AiOutlineClose, AiOutlineMail, AiOutlineMenu } from "react-icons/ai";
import { BsGithub, BsLinkedin } from "react-icons/bs";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import PlayerChip from "@/components/PlayerChip";
import RidgeProgress from "@/components/RidgeProgress";
import { contactLinks } from "@/data/contactLinks";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type CloseReason = "escape" | "button" | "backdrop" | "viewport" | "link";

const NavBar = () => {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeReason = useRef<CloseReason | null>(null);
  const pendingFocus = useRef<string | null>(null);
  const wasOpen = useRef(false);
  const restoreScrollPosition = useRef(true);
  const [active, setActive] = useState("#home");
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const content = usePortfolioContent();

  const closeNav = useCallback((reason: CloseReason = "button") => {
    restoreScrollPosition.current = reason !== "link";
    closeReason.current = reason;
    setNav(false);
  }, []);

  const handleNavigation = useCallback((href: string) => {
    pendingFocus.current = href;
    closeReason.current = "link";
    restoreScrollPosition.current = false;
    setNav(false);
  }, []);

  const toggleNav = useCallback(() => {
    restoreScrollPosition.current = true;
    closeReason.current = null;
    pendingFocus.current = null;
    setNav((previous) => !previous);
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktopViewport.matches) closeNav("viewport");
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

  // Restore focus only when the drawer was dismissed without navigating.
  useEffect(() => {
    if (nav) {
      wasOpen.current = true;
      return;
    }
    if (!wasOpen.current) return;

    wasOpen.current = false;
    const reason = closeReason.current;
    const target = pendingFocus.current;
    closeReason.current = null;
    pendingFocus.current = null;

    if (reason === "link" && target) {
      const frame = window.requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (reason && reason !== "viewport" && reason !== "link") {
      trigger.current?.focus({ preventScroll: true });
    }
  }, [nav]);

  const navLinks = content.navigation.links;
  useEffect(() => {
    // A fixed body resets window.scrollY while the mobile dialog is open.
    if (nav) return;
    const sections = navLinks.map(({ href }) => document.querySelector(href));
    let offsets: number[] = [];
    let bottom = 0;
    let current = "";
    const update = () => {
      const y = window.scrollY;
      let index = navLinks.length - 1;
      if (y < bottom) {
        while (index > 0 && offsets[index] > y + 120) index--;
      }
      const next = navLinks[index].href;
      if (current !== next) {
        current = next;
        setActive(next);
      }
    };
    const measure = () => {
      const y = window.scrollY;
      offsets = sections.map((section) =>
        section ? section.getBoundingClientRect().top + y : Infinity,
      );
      bottom = document.documentElement.scrollHeight - window.innerHeight - 2;
      update();
    };
    const observer = new ResizeObserver(measure);
    for (const section of sections) if (section) observer.observe(section);
    observer.observe(document.body);
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [nav, navLinks]);

  useIsomorphicLayoutEffect(() => {
    if (!nav) return;
    const modal = dialog.current;
    modal?.showModal();
    return () => {
      modal?.close();
    };
  }, [nav]);

  return (
    <nav
      className={`site-nav${scrolled ? " is-scrolled" : ""}`}
      aria-label={content.navigation.primaryLabel}
    >
      <div className="site-nav-inner">
        <Link href="#home" className="brand" aria-label={content.navigation.brandLabel}>
          <Image
            src="/favicon.svg"
            alt=""
            width={30}
            height={30}
            className="brand-mark"
            unoptimized
          />
          <span className="brand-name">Matias Arias</span>
        </Link>

        <ul className="nav-links">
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

        <div className="nav-actions">
          <PlayerChip />
          <div className="nav-lang hidden lg:flex">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            ref={trigger}
            onClick={toggleNav}
            className="nav-trigger lg:hidden"
            aria-label={nav ? content.navigation.closeMenu : content.navigation.openMenu}
            aria-haspopup="dialog"
            aria-controls="mobile-navigation"
            aria-expanded={nav}
          >
            {nav ? (
              <AiOutlineClose aria-hidden size={26} />
            ) : (
              <AiOutlineMenu aria-hidden size={26} />
            )}
          </button>
        </div>
      </div>

      <RidgeProgress />

      {nav && (
        <dialog
          id="mobile-navigation"
          ref={dialog}
          aria-label={content.navigation.mobileLabel}
          onCancel={() => closeNav("escape")}
          className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent text-lake-ivory backdrop:bg-lake-ink/85 lg:hidden"
          onClick={() => closeNav("backdrop")}
        >
          <div className="nav-drawer-panel" onClick={(event) => event.stopPropagation()}>
            <div className="nav-drawer-head">
              <Link
                href="#home"
                className="brand"
                aria-label={content.navigation.brandLabel}
                onClick={() => handleNavigation("#home")}
              >
                <Image
                  src="/favicon.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="brand-mark"
                  unoptimized
                />
                <span className="brand-name">Matias Arias</span>
              </Link>
              <button
                type="button"
                onClick={() => closeNav("button")}
                className="nav-trigger"
                aria-label={content.navigation.closeMenu}
              >
                <AiOutlineClose aria-hidden size={24} />
              </button>
            </div>

            <div className="nav-drawer-player">
              <PlayerChip variant="drawer" />
            </div>

            <ul className="nav-drawer-links">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active === href ? "location" : undefined}
                    onClick={() => handleNavigation(href)}
                    className="nav-drawer-link"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="nav-drawer-lang">
              <LanguageSwitcher />
            </div>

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
                <BsLinkedin aria-hidden size={20} />
              </a>

              <a
                href={contactLinks.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={content.social.github}
                className="rounded-full border border-lake-mist/30 bg-lake-surface p-3 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
              >
                <BsGithub aria-hidden size={20} />
              </a>

              <a
                href={contactLinks.email}
                aria-label={content.social.email}
                className="rounded-full border border-lake-mist/30 bg-lake-surface p-3 text-lake-ivory transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lake-mist"
              >
                <AiOutlineMail aria-hidden size={20} />
              </a>
            </div>
          </div>
        </dialog>
      )}
    </nav>
  );
};

export default NavBar;
