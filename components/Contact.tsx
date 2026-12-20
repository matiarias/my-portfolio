import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BsArrowUpRight, BsCheck2, BsCopy, BsGithub, BsLinkedin } from "react-icons/bs";

import TitleSections from "@/components/TitleSections";
import { contactLinks, email } from "@/data/contactLinks";
import { useLocalTime } from "@/hooks/useLocalTime";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

// One continuous ridge along the bottom of the postcard.
function Horizon() {
  return (
    <svg
      className="postcard-ridge"
      viewBox="0 0 1200 94"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="scale(1.25 1)">
        <path
          fill="currentColor"
          opacity=".1"
          d="M0 18 46 46 84 32 93 38 115 33 220 72 285 29 334 56 382 38 409 52 480 13 538 56 586 40 650 72 746 35 791 47 845 9 875 29 886 22 960 54V94H0Z"
        />
        <path
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
          d="M0 39 30 46 45 55 90 52 127 68 165 56 198 66 251 42 262 45 284 32 309 49 350 64 380 53 412 61 472 37 492 41 520 26 553 49 591 54 642 75 704 54 733 57 770 37 786 42 810 28 862 56 895 46 916 61 960 49"
        />
        <path
          fill="currentColor"
          opacity=".12"
          d="M0 62 66 75 99 62 166 80 247 60 295 77 345 61 432 82 518 53 530 58 557 51 626 73 703 67 764 79 860 49 892 60 923 41 960 53V94H0Z"
        />
      </g>
    </svg>
  );
}

export default function Contact() {
  const { contact, hero } = usePortfolioContent();
  const locale = useRouter().locale === "en" ? "en" : "es";
  const localTime = useLocalTime(locale);
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (status !== "copied") return;
    const id = window.setTimeout(() => setStatus(null), 3000);
    return () => window.clearTimeout(id);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const profiles = [
    {
      title: contact.linkedin,
      url: contactLinks.linkedin,
      handle: "/in/matiasarias27",
      action: contact.connect,
      Icon: BsLinkedin,
    },
    {
      title: contact.github,
      url: contactLinks.github,
      handle: "/matiarias",
      action: contact.code,
      Icon: BsGithub,
    },
  ];

  return (
    <section tabIndex={-1} className="section-shell" id="contact">
      <TitleSections title={contact.title} />

      <div className="contact-intro">
        <h3>{contact.heading}</h3>
        <p className="copy">{contact.intro}</p>
      </div>

      <div className="postcard-meta">
        <span className="availability">
          <span className="availability-dot" aria-hidden="true" />
          {contact.availability}
        </span>
        <p className="contact-place">
          {hero.location} · UTC−3
          {localTime && (
            <>
              {" · "}
              <span className="sr-only">{contact.localTimeLabel}: </span>
              <span>{localTime}</span>
            </>
          )}
        </p>
      </div>

      <div className="postcard panel">
        <Horizon />

        <div className="postcard-email">
          <p className="postcard-label">{contact.email}</p>
          <p className="address select-all">{email}</p>

          <div className="postcard-actions">
            <a className="cta" href={contactLinks.email}>
              {contact.write}
              <BsArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              className="copy-button"
              onClick={copy}
              data-state={status === "copied" ? "copied" : undefined}
            >
              {status === "copied" ? (
                <BsCheck2 aria-hidden="true" />
              ) : (
                <BsCopy aria-hidden="true" />
              )}
              {status === "copied" ? contact.copied : contact.copy}
            </button>
          </div>

          <span
            role="status"
            aria-live="polite"
            className="copy-status"
            data-state={status ?? undefined}
          >
            {status && contact[status]}
          </span>
        </div>

        <div className="postcard-profiles">
          <p className="postcard-label">{contact.profilesLabel}</p>

          <div className="profile-list">
            {profiles.map(({ title, url, handle, action, Icon }) => (
              <a
                key={url}
                className="profile-row"
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title}: ${handle} — ${action}`}
              >
                <span className="profile-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="profile-copy">
                  <span className="profile-name">{title}</span>
                  <span className="profile-handle">{handle}</span>
                </span>
                <BsArrowUpRight className="profile-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
