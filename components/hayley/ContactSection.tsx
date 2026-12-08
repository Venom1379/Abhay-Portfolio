"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { PROFILE } from "@/data/content";
import { useSectionReveal } from "@/hooks/useSectionReveal";

interface ContactSectionProps {
  isActive: boolean;
}

export default function ContactSection({ isActive }: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  useSectionReveal(sectionRef, isActive);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus("error");
      setFeedback("Please write a short message (at least 10 characters).");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Something went wrong. Please try emailing directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent! I will get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please reach out via email or WhatsApp.");
    }
  };

  return (
    <div ref={sectionRef} className="mx-auto flex w-full max-w-6xl flex-col justify-between">
      <div>
        <div className="mb-6">
          <p className="reveal-item text-xs font-bold uppercase tracking-[0.26em] text-[#9a7d3f]">
            GET IN TOUCH
          </p>
          <h2
            id="hayley-contact-heading"
            className="reveal-item hayley-display mt-2 text-4xl font-extrabold uppercase tracking-tight text-[#b89b5e] sm:text-5xl"
          >
            LET&apos;S WORK TOGETHER
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clickable Contact Cards */}
          <div className="space-y-3 lg:col-span-5">
            <p className="reveal-item text-sm leading-relaxed text-[#5a5852]">
              Open to full-time, remote, and hybrid Web Developer and Backend Engineer roles.
            </p>

            <div className="reveal-item grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="hayley-card flex items-center gap-3.5 rounded-xl border border-[#111111]/10 bg-white p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5ea892]/15 text-[#5ea892]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a7d3f]">
                    Email
                  </div>
                  <div className="truncate text-sm font-semibold text-[#111111]">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:+91${PROFILE.phoneRaw}`}
                className="hayley-card flex items-center gap-3.5 rounded-xl border border-[#111111]/10 bg-white p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5ea892]/15 text-[#5ea892]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a7d3f]">
                    Phone
                  </div>
                  <div className="text-sm font-semibold text-[#111111]">
                    {PROFILE.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hayley-card flex items-center gap-3.5 rounded-xl border border-[#111111]/10 bg-white p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5ea892]/15 text-[#5ea892]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a7d3f]">
                    WhatsApp
                  </div>
                  <div className="text-sm font-semibold text-[#111111]">
                    Message on WhatsApp
                  </div>
                </div>
              </a>

              <div className="hayley-card flex items-center gap-3.5 rounded-xl border border-[#111111]/10 bg-white p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c4644f]/15 text-[#c4644f]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a7d3f]">
                    Location
                  </div>
                  <div className="text-sm font-semibold text-[#111111]">
                    {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="reveal-item lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#111111]/10 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="hayley-contact-website">Website</label>
                <input
                  id="hayley-contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hayley-contact-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Name
                  </label>
                  <input
                    id="hayley-contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#111111]/15 bg-[#f6f4ef] px-4 py-2.5 text-sm text-[#111111] placeholder-[#5a5852]/60 focus:border-[#5ea892] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hayley-contact-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Email
                  </label>
                  <input
                    id="hayley-contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[#111111]/15 bg-[#f6f4ef] px-4 py-2.5 text-sm text-[#111111] placeholder-[#5a5852]/60 focus:border-[#5ea892] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="hayley-contact-message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  Message
                </label>
                <textarea
                  id="hayley-contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className="w-full resize-none rounded-xl border border-[#111111]/15 bg-[#f6f4ef] px-4 py-2.5 text-sm text-[#111111] placeholder-[#5a5852]/60 focus:border-[#5ea892] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                    status === "success"
                      ? "border-[#5ea892]/40 bg-[#5ea892]/10 text-[#2b6b58]"
                      : "border-[#c4644f]/40 bg-[#c4644f]/10 text-[#9c3e2b]"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-5">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="hayley-pill-btn inline-flex items-center gap-2 rounded-full bg-[#5ea892] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#4d937e] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === "loading" ? "SENDING..." : "SEND MESSAGE"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="reveal-item mt-7 flex flex-wrap items-center justify-end gap-4 border-t border-[#111111]/10 pt-4 text-[11px] font-medium uppercase tracking-wider text-[#5a5852]">
        <p>&copy; 2026 ABHAY PATEL, ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  );
}
