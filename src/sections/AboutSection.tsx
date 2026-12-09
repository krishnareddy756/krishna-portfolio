import { motion } from "framer-motion";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { PROFILE } from "../data/profile";

export function AboutSection() {
  return (
    <section id="about">
      <SectionBand title="About" />
      <Container className="space-y-4 px-6 py-7 sm:px-8">
        {PROFILE.about.map((paragraph, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex gap-2 text-[14.5px] leading-relaxed text-[var(--muted)]"
          >
            <span aria-hidden="true" className="font-mono text-[var(--soft)]">
              •
            </span>
            <p>{paragraph}</p>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--card)] p-5"
        >
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg)]">
            Developer Snapshot
          </p>
          <ul className="grid grid-cols-1 gap-2 font-mono text-[13px] text-[var(--muted)] sm:grid-cols-2">
            {PROFILE.tldr.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
