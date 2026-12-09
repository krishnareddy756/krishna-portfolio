import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, CircleCheck, Copy, Mail, Send } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { SocialHoverCards } from "../components/interactive/SocialHoverCards";
import { LiveClock } from "../components/interactive/LiveClock";
import { PROFILE } from "../data/profile";

interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setErrorMessage("Please fill out your name, email address, and message.");
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setErrorMessage(null);
    setSubmittedName(name);

    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      setSubmittedName(null);
      setForm(INITIAL_FORM);
      submitTimerRef.current = null;
    }, 4000);
  };

  return (
    <section id="contact">
      <SectionBand title="Contact" />

      <Container>
        <div className="border border-[var(--line)]">
          {/* Top 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left cell: Direct Inbox + Social Hover Cards + Live Clock */}
            <div className="border-b border-[var(--line)] p-6 md:border-r md:p-8">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)]">
                  <Mail className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                    Direct Inbox
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    Best way to reach me
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                  Email Address
                </span>
                <div className="mt-2 flex items-center justify-between gap-3 border border-[var(--line)] bg-[var(--chip)] p-3">
                  <a
                    href={PROFILE.socials.email}
                    className="truncate font-mono text-[12px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    title="Copy email to clipboard"
                    aria-label={
                      copied ? "Email copied to clipboard" : "Copy email address"
                    }
                    className="shrink-0 cursor-pointer border border-[var(--line)] bg-[var(--bg)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    {copied ? (
                      <Check
                        className="size-3.5 text-blue-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="size-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email copied to clipboard." : ""}
                </span>
              </div>

              <div className="mt-8">
                <h4 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                  Find Me Online
                </h4>
                <SocialHoverCards />
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[var(--line)] pt-5 text-[11px] text-[var(--muted)]">
                <LiveClock />
              </div>
            </div>

            {/* Right cell: Availability CTA */}
            <div className="flex flex-col justify-between border-b border-[var(--line)] p-6 md:p-8">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                  Let&apos;s Work Together
                </span>
                <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-[var(--fg)]">
                  Have an idea?
                  <br />
                  Let&apos;s build it.
                </h3>
                <p className="mt-4 max-w-md text-[13px] leading-6 text-[var(--muted)]">
                  Whether you have a project, an opportunity, an interesting
                  idea, or simply want to talk about technology, I&apos;d love
                  to hear from you.
                </p>
              </div>

              <div className="mt-8 border-t border-[var(--line)] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    Available For
                  </span>
                  <span className="text-[11px] text-[var(--muted)]">
                    Freelance · Internships · Full-Time
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2-column grid: Contact Form */}
          <div className="border-t border-[var(--line)]">
            <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr]">
              <div className="border-b border-[var(--line)] p-6 md:border-b-0 md:border-r md:p-8">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                  Contact Form
                </span>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[var(--fg)]">
                  Send a Message
                </h3>
                <p className="mt-3 max-w-sm text-[13px] leading-6 text-[var(--muted)]">
                  Tell me a little about yourself and what you&apos;re working
                  on. I&apos;ll get back to you as soon as possible.
                </p>
                <div className="mt-8 border-t border-[var(--line)] pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    Response
                  </p>
                  <p className="mt-2 text-[12px] text-[var(--muted)]">
                    Usually within 24–48 hours.
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {submittedName ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[300px] items-center justify-center border border-blue-500/30 bg-blue-500/10 p-6 text-center text-blue-300"
                  >
                    <div>
                      <CircleCheck
                        className="mx-auto mb-3 size-8 text-blue-400"
                        aria-hidden="true"
                      />
                      <h4 className="text-[15px] font-semibold">
                        Message Sent!
                      </h4>
                      <p className="mt-1 text-xs text-blue-200/80">
                        Thanks for reaching out, {submittedName}. I&apos;ll get
                        back to you shortly.
                      </p>
                      <p className="mt-3 font-mono text-[10px] text-blue-200/60">
                        Client-side preview only — for direct delivery, email{" "}
                        {PROFILE.email}.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {errorMessage && (
                      <div
                        role="alert"
                        className="border border-amber-500/40 bg-amber-500/10 px-3 py-2 font-mono text-[11px] text-amber-300"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(event) => {
                          setForm((prev) => ({
                            ...prev,
                            name: event.target.value,
                          }));
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Your name"
                        className="w-full border border-[var(--line)] bg-[var(--chip)] px-3 py-3 text-[12px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--soft)] focus:border-blue-500/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(event) => {
                          setForm((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }));
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="you@example.com"
                        className="w-full border border-[var(--line)] bg-[var(--chip)] px-3 py-3 text-[12px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--soft)] focus:border-blue-500/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={6}
                        required
                        value={form.message}
                        onChange={(event) => {
                          setForm((prev) => ({
                            ...prev,
                            message: event.target.value,
                          }));
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="Tell me about your project, idea, or opportunity..."
                        className="w-full resize-none border border-[var(--line)] bg-[var(--chip)] px-3 py-3 text-[12px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--soft)] focus:border-blue-500/60"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--fg)] px-6 py-3 text-[12px] font-semibold text-[var(--bg)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
                    >
                      Send Message
                      <Send className="size-3.5" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
