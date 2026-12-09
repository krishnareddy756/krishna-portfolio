import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import {
  GitHubBrandIcon,
  LeetCodeBrandIcon,
  LinkedInBrandIcon,
} from "../components/icons/BrandIcons";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { CONTACT_SOCIAL_LINKS, SOCIAL_HOVER_PROFILES } from "../data/socials";
import { PROFILE } from "../data/profile";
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

function getShortSublabel(key: SocialKey): string {
  switch (key) {
    case "github":
      return SOCIAL_HOVER_PROFILES.github.handle;
    case "linkedin":
      return "in/sai-krishna";
    case "leetcode":
      return SOCIAL_HOVER_PROFILES.leetcode.handle;
    case "email":
      return "Direct email";
    case "resume":
      return "View CV";
  }
}

function fallbackCopyText(text: string): boolean {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function ContactStripSection() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let success = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        success = true;
      } catch {
        success = fallbackCopyText(PROFILE.email);
      }
    } else {
      success = fallbackCopyText(PROFILE.email);
    }

    if (!success) return;

    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  const socialCount = CONTACT_SOCIAL_LINKS.length;

  return (
    <section id="contact" aria-label="Contact">
      <SectionBand
        title="Contact"
        aside={
          PROFILE.status.available ? (
            <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--soft)] sm:inline-flex">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-500"
              />
              <span>Open to opportunities</span>
            </span>
          ) : undefined
        }
      />

      <Container className="px-6 py-7 sm:px-8 sm:py-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          {/* Editorial Action Banner */}
          <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="bg-stripes pointer-events-none absolute inset-y-0 right-0 w-32 opacity-20 [mask-image:linear-gradient(to_left,black,transparent)]"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--soft)]">
                  Get in touch
                </p>
                <h3 className="mt-1 font-serif text-[26px] font-normal leading-[1.12] tracking-tight text-[var(--fg)] sm:text-[30px]">
                  Let&apos;s build something together.
                </h3>
                <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                  Open to software engineering roles, full-stack collaborations,
                  and technical conversations.
                </p>
                <a
                  href={PROFILE.socials.email}
                  className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--fg)] underline decoration-[var(--line-active)] underline-offset-4 transition-colors hover:decoration-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)]"
                >
                  <Mail size={12.5} aria-hidden="true" className="text-[var(--soft)]" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2.5 text-[12.5px] font-semibold text-[var(--bg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)]"
                >
                  <Send size={13} aria-hidden="true" />
                  <span>Send a Message</span>
                </Link>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copied
                      ? "Email address copied to clipboard"
                      : `Copy email address ${PROFILE.email}`
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3.5 py-2.5 font-mono text-[12px] text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-active)] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card)]"
                >
                  {copied ? (
                    <>
                      <Check
                        size={13.5}
                        aria-hidden="true"
                        className="text-emerald-500"
                      />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy
                        size={13.5}
                        aria-hidden="true"
                        className="text-[var(--muted)]"
                      />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </div>
            </div>
          </div>

          {/* 5-Link Social Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {CONTACT_SOCIAL_LINKS.map((item, index) => {
              const isMailto = item.href.startsWith("mailto:");
              const isOrphanLastOnMobile =
                socialCount % 2 === 1 && index === socialCount - 1;

              return (
                <a
                  key={item.key}
                  href={item.href}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noopener noreferrer"}
                  aria-label={`${item.label} (${getShortSublabel(item.key)})`}
                  className={`group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-active)] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
                    isOrphanLastOnMobile ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid size-7 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--fg)]">
                      {renderSocialIcon(item.key)}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                    />
                  </div>

                  <div className="mt-3 min-w-0">
                    <p className="text-[12.5px] font-medium text-[var(--fg)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--soft)]">
                      {getShortSublabel(item.key)}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
