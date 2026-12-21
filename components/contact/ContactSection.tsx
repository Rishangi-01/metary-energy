"use client";

import { useMemo, useState, type FormEvent } from "react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Mail, PhoneCall, Send, Check } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Theme: #fcca03 (accent) · #303030 (text) · #000000 · #ffffff       */
/* ------------------------------------------------------------------ */

/* Fonts (add once in app/layout.tsx):
 *
 * import { Raleway, Open_Sans } from "next/font/google";
 * const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway", weight: ["500","600","700","800"] });
 * const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", weight: ["300","400"], style: ["normal","italic"] });
 * <body className={`${raleway.variable} ${openSans.variable}`}>
 */

import { projectContentData } from "@/data";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

/* Faint "network map" background (deterministic => no hydration mismatch) */
function NetworkBackground() {
  const { nodes, lines } = useMemo(() => {
    let seed = 7;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const nodes = Array.from({ length: 70 }, () => ({
      x: Math.round(rnd() * 1300),
      y: Math.round(rnd() * 520),
      r: Math.round((1.5 + rnd() * 3) * 10) / 10,
    }));
    const lines: [number, number, number, number][] = [];
    nodes.forEach((a, i) =>
      nodes.slice(i + 1).forEach((b) => {
        if (Math.hypot(a.x - b.x, a.y - b.y) < 130) lines.push([a.x, a.y, b.x, b.y]);
      })
    );
    return { nodes, lines };
  }, []);

  return (
    <svg
      aria-hidden
      viewBox="0 0 1300 520"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
    >
      {lines.map(([x1, y1, x2, y2], index) => (
        <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000" strokeOpacity="0.07" strokeWidth="1" />
      ))}
      {nodes.map((n, index) => (
        <circle key={index} cx={n.x} cy={n.y} r={n.r} fill="#000" fillOpacity="0.08" />
      ))}
    </svg>
  );
}

/* Input styles: 36px high, 1px light border, italic light placeholder */
const fieldBase =
  "peer w-full border border-[#dcdcdc] bg-white/80 px-[17px] font-[family-name:var(--font-open-sans)] text-[13px] font-light italic text-[#303030] outline-none backdrop-blur-sm transition-all duration-300 placeholder:text-[#9a9a9a] hover:border-[#bdbdbd] focus:border-[#fcca03] focus:bg-white focus:shadow-[0_6px_20px_-8px_rgba(252,202,3,0.55)]";

function Field({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeUp} className={`relative ${className}`}>
      {children}
      {/* animated accent underline */}
      <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#fcca03] transition-transform duration-500 peer-focus:scale-x-100" />
    </motion.div>
  );
}

const contactIcons = { MapPin, Mail, PhoneCall };
const contacts = projectContentData["contact/ContactSection"].contacts.map((contact) => ({
  ...contact,
  icon: contactIcons[contact.icon as keyof typeof contactIcons],
  href:
    contact.icon === "Mail"
      ? (line: string) => `mailto:${line}`
      : contact.icon === "PhoneCall"
        ? (line: string) => `tel:${line.split(": ")[1].replace(/\s/g, "")}`
        : undefined,
}));
const content = projectContentData.uiCopy.contact;

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: replace with your API call -> await fetch("/api/contact", { method: "POST", body: new FormData(e.currentTarget) })
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="relative isolate overflow-hidden bg-white py-8 sm:py-10 lg:py-12 w-full">
      <NetworkBackground />
      {/* soft yellow glow */}
      <div className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-72 w-72 rounded-full bg-[#fcca03]/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] lg:gap-0 px-5 sm:px-8 lg:px-12">
        {/* ============================ FORM ============================ */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto w-full max-w-[513px] lg:max-w-none lg:w-[513px]"
        >
          <motion.div variants={fadeUp} className="text-center">
            <p className="font-[family-name:var(--font-open-sans)] text-[13px] uppercase tracking-[0.5px] text-[#9a9a9a]">
              {content.formTagline}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-raleway)] text-[30px] font-bold uppercase leading-[1.1] text-[#303030] sm:text-[34px]">
              {content.formEyebrow}{" "}
              <span className="relative inline-block">
                {content.formTitle}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#fcca03]"
                />
              </span>
            </h2>
          </motion.div>

          <form onSubmit={onSubmit} className="mt-[48px]">
            <motion.div variants={stagger} className="flex flex-col">
              {/* Row 1 : name + email (243 x 36, gap 27) */}
              <div className="flex flex-col gap-[27px] sm:flex-row sm:gap-[27px]">
                <Field className="sm:w-[243px] sm:flex-none">
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder={projectContentData.uiCopy.placeholders.contactName}
                    className={`${fieldBase} h-[36px]`}
                  />
                </Field>
                <Field className="sm:w-[243px] sm:flex-none">
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder={projectContentData.uiCopy.placeholders.contactEmail}
                    className={`${fieldBase} h-[36px]`}
                  />
                </Field>
              </div>

              {/* Row 2 : subject (513 x 36) mt 27 */}
              <Field className="mt-[27px] w-full">
                <input
                  required
                  name="subject"
                  type="text"
                  placeholder={projectContentData.uiCopy.placeholders.contactSubject}
                  className={`${fieldBase} h-[36px]`}
                />
              </Field>

              {/* Row 3 : message (513 x 170) mt 27 */}
              <Field className="mt-[27px] w-full">
                <textarea
                  required
                  name="message"
                  placeholder={projectContentData.uiCopy.placeholders.contactMessage}
                  className={`${fieldBase} h-[170px] resize-y py-[15px]`}
                />
              </Field>

              {/* Button (155 x 41) mt 39 */}
              <motion.div variants={fadeUp} className="mt-[39px] flex justify-center">
                <motion.button
                  type="submit"
                  disabled={status !== "idle"}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative inline-flex h-[41px] min-w-[155px] items-center justify-center gap-2 overflow-hidden bg-[#fcca03] px-6 font-[family-name:var(--font-raleway)] text-[14px] font-bold text-[#000] shadow-[0_10px_25px_-10px_rgba(252,202,3,0.9)] transition-shadow duration-300 hover:shadow-[0_16px_30px_-10px_rgba(252,202,3,1)] disabled:cursor-not-allowed disabled:opacity-90"
                >
                  {/* dark fill sweep */}
                  <span className="absolute inset-0 -translate-x-full bg-[#303030] transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  {/* shine */}
                  <span className="absolute -left-10 top-0 h-full w-8 -skew-x-12 bg-white/40 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-[#fcca03]">
                    {status === "idle" && (
                      <>
                        {content.send}
                        <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                    {status === "sending" && (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        {content.sending}
                      </>
                    )}
                    {status === "sent" && (
                      <>
                        <Check size={16} /> {content.sent}
                      </>
                    )}
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          </form>
        </motion.div>

        {/* ============================ CONTACTS ============================ */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-center text-center lg:mx-auto lg:w-[360px] lg:pl-0"
        >
          <motion.div variants={fadeUp}>
            <p className="font-[family-name:var(--font-open-sans)] text-[13px] uppercase tracking-[0.5px] text-[#9a9a9a]">
              {content.contactEyebrow}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-raleway)] text-[30px] font-bold uppercase leading-[1.1] text-[#303030] sm:text-[34px]">
              {content.titleStart}{" "}
              <span className="relative inline-block">
                {content.titleEnd}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[#fcca03]"
                />
              </span>
            </h2>
          </motion.div>

          <div className="mt-[44px] flex flex-col gap-[26px]">
            {contacts.map(({ icon: Icon, title, lines, href }, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover="hover"
                className="group flex cursor-default flex-col items-center"
              >
                <motion.div
                  variants={{ hover: { y: -5, rotate: [0, -8, 8, 0], transition: { duration: 0.5 } } }}
                  className="relative flex h-[44px] w-[44px] items-center justify-center rounded-full text-[#303030] transition-colors duration-300 group-hover:bg-[#fcca03]"
                >
                  <Icon size={36} strokeWidth={1.4} className="transition-all duration-300 group-hover:scale-75" />
                </motion.div>

                <h3 className="mt-[8px] font-[family-name:var(--font-raleway)] text-[16px] font-bold uppercase text-[#303030]">
                  {title}
                </h3>

                <div className="mt-[6px] flex flex-col font-[family-name:var(--font-open-sans)] text-[#303030]">
                  {lines.map((l, index) =>
                    href ? (
                      <a
                        key={index}
                        href={href(l)}
                        className="text-[13px] font-light leading-[22px] transition-colors duration-300 hover:text-[#fcca03]"
                      >
                        {l}
                      </a>
                    ) : (
                      <span key={index} className="text-[13px] font-light leading-[22px] text-[#6b6b6b]">
                        {l}
                      </span>
                    )
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}