
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

import { projectContentData } from "@/data";

const disclaimerContent = projectContentData["disclaimers/DisclaimerSec"];
const disclaimerSections = disclaimerContent.disclaimerSections;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function DisclaimerSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="disclaimer"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.05] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* PAGE HEADING */}

        <motion.div
          initial={
            shouldReduceMotion
              ? {}
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 border-b border-[#eeeeee] pb-9 sm:mb-14 sm:pb-11"
        >

          <div className="mb-5 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center bg-[#fcca03] text-[#303030]">
              <ShieldCheck size={24} strokeWidth={1.6} />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#a98400]">
              {disclaimerContent.header.eyebrow}
            </span>

          </div>

          <h1 className="text-[30px] font-extrabold uppercase leading-tight tracking-[-1px] text-[#303030] sm:text-[38px] lg:text-[44px]">
            {disclaimerContent.header.title}
          </h1>

          <span className="mt-4 block h-[3px] w-16 bg-[#fcca03]" />

          <p className="mt-6 max-w-[850px] text-[13px] leading-[1.9] text-[#777777] sm:text-[14px]">
            {disclaimerContent.header.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium text-[#999999]">
            <span>{projectContentData.uiCopy.legal.lastUpdatedPrefix} {disclaimerContent.header.lastUpdated}</span>
            <span className="h-1 w-1 rounded-full bg-[#fcca03]" />
            <span>{disclaimerContent.header.category}</span>
          </div>

        </motion.div>

        {/* DISCLAIMER CONTENT */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex flex-col"
        >

          {disclaimerSections.map((section, index) => (
            <motion.article
              key={index}
              variants={sectionVariants}
              className="group relative border-b border-[#eeeeee] py-8 pl-0 transition-all duration-300 hover:border-[#fcca03] sm:py-9 sm:pl-3"
            >

              {/* SECTION NUMBER */}

              <div className="flex items-start gap-4 sm:gap-6">

                <span className="hidden pt-1 text-[13px] font-extrabold tracking-wide text-[#d6ae22] sm:block">
                  {section.id}
                </span>

                <div className="min-w-0 flex-1">

                  {/* SECTION TITLE */}

                  <div className="flex items-center justify-between gap-3">

                    <h2 className="text-[16px] font-extrabold uppercase tracking-[-0.2px] text-[#303030] transition-colors duration-300 group-hover:text-[#b38d00] sm:text-[18px]">
                      {section.title}
                    </h2>

                    <span className="shrink-0 text-[11px] font-bold text-[#cccccc] transition-colors duration-300 group-hover:text-[#fcca03] sm:hidden">
                      {section.id}
                    </span>

                  </div>

                  {/* YELLOW UNDERLINE */}

                  <span className="mt-3 block h-[2px] w-8 bg-[#fcca03] transition-all duration-500 group-hover:w-16" />

                  {/* DESCRIPTION */}

                  <div className="mt-5 flex flex-col gap-4">

                    {section.description.map((paragraph, index) => (
                      <p
                        key={index}
                        className="max-w-[950px] text-[12px] leading-[2] text-[#777777] transition-colors duration-300 group-hover:text-[#555555] sm:text-[13px] lg:text-[14px]"
                      >
                        {paragraph}
                      </p>
                    ))}

                  </div>

                </div>

              </div>

              {/* LEFT ACCENT */}

              <span className="absolute bottom-0 left-0 h-0 w-[2px] bg-[#fcca03] transition-all duration-500 group-hover:h-full" />

            </motion.article>
          ))}

        </motion.div>

        {/* BOTTOM NOTE */}

        <motion.div
          initial={
            shouldReduceMotion
              ? {}
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 border-l-[3px] border-[#fcca03] bg-[#fafafa] px-5 py-6 sm:px-7"
        >

          <h3 className="text-[14px] font-bold uppercase tracking-wide text-[#303030]">
            {disclaimerContent.bottomNote.title}
          </h3>

          <p className="mt-3 text-[12px] leading-7 text-[#888888] sm:text-[13px]">
            {disclaimerContent.bottomNote.description}
          </p>

          <a
            href={disclaimerContent.bottomNote.href}
            className="group mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-[#303030] transition-colors duration-300 hover:text-[#b38d00]"
          >
            {disclaimerContent.bottomNote.linkLabel}

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

        </motion.div>

      </div>
    </section>
  );
}
