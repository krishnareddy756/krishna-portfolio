import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Mail } from "lucide-react";
import {
  GitHubBrandIcon,
  LeetCodeBrandIcon,
  LinkedInBrandIcon,
  VerifiedBadgeIcon,
} from "../icons/BrandIcons";
import { CONTACT_SOCIAL_LINKS, SOCIAL_HOVER_PROFILES } from "../../data/socials";
import { PROFILE } from "../../data/profile";
import type { SocialKey } from "../../types/portfolio";

interface SocialHoverCardsProps {
  className?: string;
}

function renderPillIcon(key: SocialKey): ReactNode {
  const iconClass =
    "h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:scale-110 group-hover:text-white";
  switch (key) {
    case "github":
      return <GitHubBrandIcon className={iconClass} />;
    case "linkedin":
      return <LinkedInBrandIcon className={iconClass} />;
    case "leetcode":
      return <LeetCodeBrandIcon className={iconClass} />;
    case "email":
      return <Mail className={iconClass} aria-hidden="true" />;
    case "resume":
      return <FileText className={iconClass} aria-hidden="true" />;
  }
}

export function SocialHoverCards({ className = "" }: SocialHoverCardsProps) {
  const [activeKey, setActiveKey] = useState<SocialKey | null>(null);

  return (
    <div className={`flex flex-wrap items-center gap-3.5 ${className}`}>
      {CONTACT_SOCIAL_LINKS.map((item) => {
        const isMailto = item.href.startsWith("mailto:");
        const card = SOCIAL_HOVER_PROFILES[item.key];
        const isOpen = activeKey === item.key;

        return (
          <div
            key={item.key}
            className="relative"
            onMouseEnter={() => setActiveKey(item.key)}
            onMouseLeave={() =>
              setActiveKey((prev) => (prev === item.key ? null : prev))
            }
          >
            <a
              href={item.href}
              target={isMailto ? undefined : "_blank"}
              rel={isMailto ? undefined : "noopener noreferrer"}
              onFocus={() => setActiveKey(item.key)}
              onBlur={() =>
                setActiveKey((prev) => (prev === item.key ? null : prev))
              }
              className="group flex cursor-pointer items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-4 py-2 font-mono text-xs text-neutral-300 shadow-sm transition-all duration-300 hover:border-neutral-600 hover:bg-neutral-800/80 hover:text-white active:scale-95"
            >
              {renderPillIcon(item.key)}
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="text-[10px] text-neutral-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
              >
                ↗
              </span>
            </a>

            <AnimatePresence>
              {isOpen && card && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3.5 w-72 -translate-x-1/2 select-none overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/95 shadow-2xl backdrop-blur-xl"
                >
                  <div className="relative flex h-20 w-full items-center justify-center overflow-hidden bg-neutral-950">
                    <img
                      src={PROFILE.socialBannerImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <span className="relative z-10 rounded-md border border-white/20 bg-black/60 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white shadow-sm backdrop-blur-md">
                      {card.bannerText}
                    </span>
                  </div>

                  <div className="relative px-4 pb-4 pt-1">
                    <div className="absolute -top-6 left-4 h-12 w-12 overflow-hidden rounded-full border-2 border-neutral-900 bg-neutral-950 shadow-md">
                      <img
                        src={PROFILE.profileImages[0]}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-7">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">
                          {PROFILE.name}
                        </span>
                        <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                        {card.pronouns && (
                          <span className="rounded-md border border-neutral-700 bg-neutral-800 px-1.5 py-0.5 font-mono text-[9px] text-neutral-400">
                            {card.pronouns}
                          </span>
                        )}
                      </div>

                      <p className="mt-0.5 font-mono text-[10px] text-neutral-400">
                        {card.handle}
                      </p>

                      <p className="mt-2.5 text-[10px] leading-relaxed text-neutral-300">
                        {card.bio}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-3 border-t border-neutral-800 pt-2 font-mono text-[9px] text-neutral-400">
                        {card.stats.map((stat) => (
                          <span key={stat} className="flex items-center gap-1">
                            <span className="h-1 w-1 rounded-full bg-blue-400" />
                            {stat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
