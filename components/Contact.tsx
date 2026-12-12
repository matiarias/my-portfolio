import { useEffect, useState } from "react";
import { BsArrowUpRight, BsCheck2, BsCopy, BsEnvelope, BsGithub, BsLinkedin } from "react-icons/bs";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";
import TitleSections from "@/components/TitleSections";
import { contactLinks, email } from "@/data/contactLinks";

// Three windows onto one continuous ridge.
function Ridge({ index }: { index: number }) {
  return (
    <svg
      className="ridge"
      viewBox={`${index * 320} 0 320 94`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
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
    </svg>
  );
}

export default function Contact() {
  const { contact, hero } = usePortfolioContent();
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
      <div className="flex flex-wrap gap-4 justify-between items-end mb-8">
        <div className="max-w-2xl">
          <h3 className="text-3xl mb-3">{contact.heading}</h3>
          <p className="copy">{contact.intro}</p>
        </div>
        <p className="text-lake-mist">{hero.location} · UTC−3</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="panel contact-card">
          <Ridge index={0} />
          <div className="channel">
            <BsEnvelope aria-hidden />
            {contact.email}
          </div>
          <p className="address select-all">{email}</p>
          <div className="contact-actions">
            <a className="action" href={contactLinks.email}>
              {contact.write}
              <BsArrowUpRight aria-hidden />
            </a>
            <button type="button" className="action" onClick={copy}>
              {status === "copied" ? <BsCheck2 aria-hidden /> : <BsCopy aria-hidden />}
              {contact.copy}
            </button>
          </div>
          <span role="status" className="copy-status">
            {status && contact[status]}
          </span>
        </div>
        {profiles.map(({ title, url, handle, action, Icon }, index) => (
          <a key={url} className="panel contact-card" href={url} target="_blank" rel="noreferrer">
            <Ridge index={index + 1} />
            <span className="channel">
              <Icon aria-hidden />
              {title}
            </span>
            <span className="address">{handle}</span>
            <span className="contact-actions">
              <span className="action">
                {action}
                <BsArrowUpRight aria-hidden />
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
