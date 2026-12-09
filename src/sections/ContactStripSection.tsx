import type { ReactNode } from "react";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import {
  GitHubBrandIcon,
  LeetCodeBrandIcon,
  LinkedInBrandIcon,
} from "../components/icons/BrandIcons";
import { CONTACT_SOCIAL_LINKS } from "../data/socials";
import type { SocialKey } from "../types/portfolio";

function renderSocialIcon(key: SocialKey): ReactNode {
  switch (key) {
    case "github":
      return <GitHubBrandIcon className="size-4" />;
    case "linkedin":
      return <LinkedInBrandIcon className="size-4" />;
    case "leetcode":
      return <LeetCodeBrandIcon className="size-4" />;
    case "email":
      return <Mail className="size-4" aria-hidden="true" />;
    case "resume":
      return <FileText className="size-4" aria-hidden="true" />;
  }
}

export function ContactStripSection() {
  return (
    <section id="contact">
      <SectionBand title="Contact" />
      <Container>
        <div className="grid grid-cols-2 border-b border-[var(--line)] sm:grid-cols-5 sm:border-b-0">
          {CONTACT_SOCIAL_LINKS.map((item, index) => {
            const isMailto = item.href.startsWith("mailto:");
            const isLast = index === CONTACT_SOCIAL_LINKS.length - 1;
            return (
              <a
                key={item.key}
                href={item.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                className={`group flex items-center justify-center gap-2.5 border-[var(--line)] px-3 py-4 text-[13px] font-medium transition-colors duration-200 hover:bg-[var(--hover)] ${
                  index % 2 === 0 ? "border-r" : "border-r-0"
                } ${index < 4 ? "border-b" : "border-b-0"} sm:border-b-0 ${
                  isLast ? "sm:border-r-0" : "sm:border-r"
                }`}
              >
                <span className="grid size-8 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
                  {renderSocialIcon(item.key)}
                </span>
                <span className="text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
                  {item.label}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                />
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
