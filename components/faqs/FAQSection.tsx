"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";

import { projectContentData } from "@/data";

const faqs = projectContentData["faqs/FAQSection"].faqs;
const content = projectContentData.uiCopy.faq;

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-2 lg:gap-8 xl:gap-9">
          {/* LEFT FAQ ACCORDION */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <motion.div
                  key={index}
                  layout={!shouldReduceMotion}
                  transition={{ duration: 0.35 }}
                  className={`overflow-hidden border transition-all duration-300 ${
                    isOpen
                      ? "border-[#e5e5e5] bg-white shadow-sm"
                      : "border-transparent bg-white shadow-[0_4px_16px_rgba(0,0,0,0.07)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.10)]"
                  }`}
                >
                  {/* QUESTION BUTTON */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className={`flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300 sm:px-7 ${
                      isOpen
                        ? "bg-[#fcca03] text-[#303030]"
                        : "bg-white text-[#303030] hover:bg-[#fffdf5]"
                    }`}
                  >
                    <span className="text-[12px] font-bold leading-[20px] sm:text-[14px] sm:leading-[22px]">
                      {faq.question}
                    </span>

                    <motion.span
                      animate={{
                        rotate: isOpen ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0"
                    >
                      <ChevronDown size={18} strokeWidth={1.5} />
                    </motion.span>
                  </button>

                  {/* ANSWER */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        key="answer"
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.35,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 py-5 sm:px-7 sm:py-6">
                          <p className="text-[12px] leading-[24px] text-[#999999] sm:text-[13px] sm:leading-[25px]">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="group relative min-h-[280px] overflow-hidden bg-[#f5f5f5] sm:min-h-[360px] lg:min-h-[380px] xl:min-h-[410px]"
          >
            <Image
              src={content.image}
              alt={content.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

            {/* YELLOW CORNER DECORATIONS */}
            <span className="absolute left-5 top-5 h-12 w-12 border-l-2 border-t-2 border-[#fcca03] transition-all duration-500 group-hover:left-7 group-hover:top-7 sm:left-7 sm:top-7" />

            <span className="absolute bottom-5 right-5 h-12 w-12 border-b-2 border-r-2 border-[#fcca03] transition-all duration-500 group-hover:bottom-7 group-hover:right-7 sm:bottom-7 sm:right-7" />

            {/* BOTTOM IMAGE LABEL */}
            {/* BOTTOM IMAGE LABEL */}
            <div className="absolute bottom-0 left-0 right-0 p-6 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#fcca03]">
                {content.imageEyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold uppercase text-white sm:text-2xl">
                {content.imageTitle}
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
