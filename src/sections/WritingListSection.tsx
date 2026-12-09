import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { WRITING } from "../data/writing";

interface WritingListSectionProps {
  limit?: number;
}

export function WritingListSection({ limit }: WritingListSectionProps) {
  if (WRITING.length === 0) return null;

  const visibleEntries =
    typeof limit === "number" ? WRITING.slice(0, limit) : WRITING;
  const hasMore = typeof limit === "number" && WRITING.length > limit;

  return (
    <section id="writing">
      <SectionBand title="Writing" />
      <Container>
        <div className="divide-y divide-[var(--line)]">
          {visibleEntries.map((post, index) => (
            <motion.a
              key={post.title}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group flex flex-col justify-between gap-3 px-6 py-5 transition-colors duration-200 hover:bg-[var(--hover)] sm:flex-row sm:items-baseline sm:px-8"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="w-20 shrink-0 font-mono text-[11px] text-[var(--soft)]">
                  {post.date}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-1.5 font-serif text-[18px] font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--muted)]">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--muted)]">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex shrink-0 items-center gap-2.5 self-end font-mono text-[11px] text-[var(--soft)] sm:mt-0 sm:self-auto">
                {post.readingTime && <span>{post.readingTime}</span>}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                />
              </div>
            </motion.a>
          ))}
        </div>

        {hasMore && (
          <div className="bg-stripes flex justify-center border-t border-[var(--line)] py-6">
            <Link
              to="/writing"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Read all articles
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
