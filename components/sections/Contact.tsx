"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { SectionHeading } from "@/components/sections/Timeline";
import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
}

function FloatingField({ id, label, type = "text", textarea, value, onChange }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;
  const Comp = textarea ? "textarea" : "input";

  return (
    <div className="relative">
      <Comp
        id={id}
        type={textarea ? undefined : type}
        rows={textarea ? 4 : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "peer w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 pb-2.5 pt-6 text-sm text-white",
          "outline-none transition-colors focus:border-accent/60"
        )}
      />
      <motion.label
        htmlFor={id}
        initial={false}
        animate={{
          top: floated ? "0.55rem" : "50%",
          y: floated ? 0 : "-50%",
          scale: floated ? 0.8 : 1,
          color: focused ? "#7ef1ff" : "#a1a1aa",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="pointer-events-none absolute left-4 origin-left text-sm"
      >
        {label}
      </motion.label>
    </div>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Replace with a real submission (API route, email service, etc.)
    setTimeout(() => setStatus("sent"), 900);
  }

  return (
    <section id="contact" className="relative mx-auto max-w-2xl px-6 py-32">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let's build something reliable."
        description="Open to backend developer internships — reach out and I'll respond within a day."
      />

      <div className="glass relative mt-12 overflow-hidden rounded-2xl p-8">
        <AnimatePresence mode="wait">
          {status === "sent" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center justify-center gap-3 py-10 text-center"
            >
              <CheckCircle2 className="text-accent" size={40} />
              <p className="font-display text-lg font-semibold text-white">
                Message sent
              </p>
              <p className="text-sm text-muted">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -8 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <FloatingField id="name" label="Your name" value={name} onChange={setName} />
              <FloatingField id="email" label="Email address" type="email" value={email} onChange={setEmail} />
              <FloatingField id="message" label="Message" textarea value={message} onChange={setMessage} />

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-bg shadow-glow disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                {status !== "sending" && <Send size={14} />}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
