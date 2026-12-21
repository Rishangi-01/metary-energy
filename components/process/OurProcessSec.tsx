
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  MessageSquare,
  Search,
  ClipboardCheck,
  Settings,
  Wrench,
  Headset,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { projectContentData, siteData } from "@/data";
const content = projectContentData.uiCopy.process;
const routes = projectContentData.uiCopy.routes;

const processContent = siteData.process;
const iconByName = {
  message: MessageSquare,
  search: Search,
  clipboard: ClipboardCheck,
  settings: Settings,
  wrench: Wrench,
  headset: Headset,
};
const processData = processContent.steps.map((step) => ({
  ...step,
  icon: iconByName[step.icon as keyof typeof iconByName],
}));

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function OurProcessSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-process"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 flex max-w-[650px] flex-col items-center text-center sm:mb-14"
        >
          <div className="relative px-8 py-3">

            {/* TOP LEFT CORNER */}

            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

            {/* BOTTOM RIGHT CORNER */}

            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#fcca03]" />

            <span className="mb-3 block text-[11px] font-bold uppercase tracking-[3px] text-[#c49a00]">
              {processContent.eyebrow}
            </span>

            <h2 className="text-[27px] font-extrabold uppercase leading-tight tracking-tight text-[#303030] sm:text-[32px] md:text-[36px]">
              {`${processContent.title} ${processContent.highlight}`}
            </h2>

            <p className="mt-6 max-w-[650px] text-[12px] italic leading-[25px] text-[#888888] sm:mt-9 sm:text-[13px] sm:leading-[27px]">
              {processContent.text}
            </p>

          </div>
        </motion.div>

        {/* PROCESS GRID */}

        <div className="relative">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12"
          >

            {processData.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={index}
                  variants={cardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -8,
                          transition: { duration: 0.3 },
                        }
                  }
                  className="group relative flex min-h-[340px] flex-col overflow-hidden border border-[#eeeeee] bg-white p-6 shadow-[0_5px_25px_rgba(0,0,0,0.045)] transition-all duration-500 hover:border-[#fcca03] hover:shadow-[0_15px_40px_rgba(0,0,0,0.11)] sm:p-7 lg:min-h-[355px] lg:p-8"
                >

                  {/* CORNER DECORATIONS */}

                  <span className="absolute left-0 top-0 h-7 w-7 border-l border-t border-[#303030] transition-all duration-500 group-hover:h-12 group-hover:w-12 group-hover:border-[#fcca03]" />

                  <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-[#303030] transition-all duration-500 group-hover:h-12 group-hover:w-12 group-hover:border-[#fcca03]" />

                  {/* HOVER BACKGROUND */}

                  <div className="pointer-events-none absolute inset-0 translate-y-full bg-[#303030] transition-transform duration-500 ease-out group-hover:translate-y-0" />

                  {/* TOP SECTION */}

                  <div className="relative z-10 flex items-center justify-between">

                    {/* ICON */}

                    <motion.div
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : {
                              rotate: -8,
                              scale: 1.1,
                            }
                      }
                      transition={{ duration: 0.3 }}
                      className="flex h-[65px] w-[65px] items-center justify-center bg-[#303030] text-[#fcca03] transition-colors duration-500 group-hover:bg-[#fcca03] group-hover:text-[#303030]"
                    >
                      <Icon size={31} strokeWidth={1.5} />
                    </motion.div>

                    {/* STEP NUMBER */}

                    <span className="text-[37px] font-extrabold tracking-[-2px] text-[#eeeeee] transition-colors duration-500 group-hover:text-white/10">
                      {step.id}
                    </span>

                  </div>

                  {/* CONTENT */}

                  <div className="relative z-10 mt-7">

                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#c49a00] transition-colors duration-300 group-hover:text-[#fcca03]">
                      {step.subtitle}
                    </span>

                    <h3 className="mt-2 text-[16px] font-extrabold uppercase leading-snug text-[#303030] transition-colors duration-300 group-hover:text-white sm:text-[17px]">
                      {step.title}
                    </h3>

                    {/* UNDERLINE */}

                    <span className="mt-3 block h-[2px] w-9 bg-[#fcca03] transition-all duration-500 group-hover:w-16" />

                    {/* DESCRIPTION */}

                    <p className="mt-4 text-[12px] leading-[1.9] text-[#929292] transition-colors duration-300 group-hover:text-white/65 sm:text-[13px]">
                      {step.description}
                    </p>

                  </div>

                  {/* FEATURES */}

                  <div className="relative z-10 mt-auto flex flex-col gap-3 pt-6">

                    {step.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-[#d5a800] transition-colors duration-300 group-hover:text-[#fcca03]"
                        />

                        <span className="text-[11px] font-medium text-[#888888] transition-colors duration-300 group-hover:text-white/70">
                          {feature}
                        </span>
                      </div>
                    ))}

                  </div>

                  {/* BOTTOM RIGHT ARROW */}

                  <div className="absolute bottom-5 right-5 z-10 flex h-8 w-8 translate-y-2 items-center justify-center bg-[#fcca03] text-[#303030] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </div>

                </motion.article>
              );
            })}

          </motion.div>
        </div>

        {/* BOTTOM CTA */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center justify-center gap-5 border border-[#eeeeee] bg-[#fafafa] px-5 py-8 text-center sm:mt-16 sm:flex-row sm:justify-between sm:px-9"
        >

          <div>
            <h3 className="text-[17px] font-extrabold uppercase text-[#303030] sm:text-[19px]">
              {content.ctaTitle}
            </h3>

            <p className="mt-2 text-[12px] leading-6 text-[#888888]">
              {content.ctaDescription}
            </p>
          </div>

          <a
            href={routes.contact}
            className="group inline-flex shrink-0 items-center justify-center gap-3 bg-[#fcca03] px-7 py-3.5 text-[12px] font-bold uppercase text-[#303030] transition-all duration-300 hover:-translate-y-1 hover:bg-[#303030] hover:text-white"
          >
            {content.ctaButton}

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

        </motion.div>

      </div>
    </section>
  );
}
