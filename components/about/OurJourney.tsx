
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Lightbulb,
  Rocket,
  Building2,
  Zap,
  Globe2,
  Award,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { projectContentData, siteData } from "@/data";

const journeyContent = siteData.about.journeyHeading;
const milestoneLabel = projectContentData.uiCopy.aboutJourney.milestone;
const iconByName = { Lightbulb, Building2, Rocket, Zap, Globe2 };
const journeyData = siteData.about.journey.map((item) => ({
  ...item,
  icon: iconByName[item.icon as keyof typeof iconByName],
}));

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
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
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function OurJourney() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-journey"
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
          className="mx-auto mb-16 flex max-w-[650px] flex-col items-center text-center sm:mb-20"
        >
          <div className="relative px-8 py-3">

            {/* TOP LEFT CORNER */}
            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

            {/* BOTTOM RIGHT CORNER */}
            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#fcca03]" />

            <span className="mb-3 block text-[11px] font-bold uppercase tracking-[3px] text-[#c49a00]">
              {journeyContent.eyebrow}
            </span>

            <h2 className="text-[27px] font-extrabold uppercase leading-tight tracking-tight text-[#303030] sm:text-[32px] md:text-[36px]">
              {journeyContent.title}
            </h2>

            <p className="mt-6 max-w-[650px] text-[12px] italic leading-[25px] text-[#888888] sm:mt-9 sm:text-[13px] sm:leading-[27px]">
              {journeyContent.text}
            </p>

          </div>
        </motion.div>

        {/* TIMELINE */}

        <div className="relative">

          {/* CENTRAL TIMELINE LINE - DESKTOP */}

          <div className="absolute bottom-8 left-1/2 top-8 hidden w-[2px] -translate-x-1/2 bg-[#e8e8e8] lg:block">

            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              style={{ transformOrigin: "top" }}
              className="h-full w-full bg-[#fcca03]"
            />

          </div>

          {/* MOBILE TIMELINE LINE */}

          <div className="absolute bottom-8 left-[15px] top-8 w-[2px] bg-[#fcca03]/40 lg:hidden" />

          {/* JOURNEY ITEMS */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="relative flex flex-col gap-10 sm:gap-12 lg:gap-16"
          >

            {journeyData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = item.position === "left";

              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className={`relative grid grid-cols-[32px_1fr] gap-5 lg:grid-cols-[1fr_80px_1fr] lg:gap-0`}
                >

                  {/* LEFT CARD */}

                  <div
                    className={`hidden lg:flex ${
                      isLeft
                        ? "justify-end pr-10"
                        : "justify-start pl-10"
                    } ${
                      isLeft ? "lg:col-start-1" : "lg:col-start-3"
                    } ${
                      isLeft ? "lg:row-start-1" : "lg:row-start-1"
                    }`}
                  >

                    {!isLeft && (
                      <JourneyCard
                        item={item}
                        Icon={Icon}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}

                    {isLeft && (
                      <JourneyCard
                        item={item}
                        Icon={Icon}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}

                  </div>

                  {/* TIMELINE MARKER */}

                  <div className="relative z-10 flex justify-center lg:col-start-2 lg:row-start-1">

                    <motion.div
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { scale: 1.15 }
                      }
                      className="flex h-[32px] w-[32px] items-center justify-center rounded-full border-[5px] border-white bg-[#fcca03] shadow-[0_0_0_2px_#fcca03] sm:h-[38px] sm:w-[38px]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#303030]" />
                    </motion.div>

                  </div>

                  {/* MOBILE CARD */}

                  <div className="lg:hidden">
                    <JourneyCard
                      item={item}
                      Icon={Icon}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </div>

                  {/* DESKTOP EMPTY SIDE */}

                  <div className="hidden lg:block lg:col-start-1 lg:row-start-1">
                    {isLeft ? null : null}
                  </div>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </div>
    </section>
  );
}

/* JOURNEY CARD COMPONENT */

function JourneyCard({
  item,
  Icon,
  shouldReduceMotion,
}: {
  item: (typeof journeyData)[number];
  Icon: React.ElementType;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <motion.article
      whileHover={
        shouldReduceMotion
          ? {}
          : {
              y: -6,
              transition: { duration: 0.3 },
            }
      }
      className="group relative w-full overflow-hidden border border-[#eeeeee] bg-white p-5 shadow-[0_5px_25px_rgba(0,0,0,0.045)] transition-all duration-500 hover:border-[#fcca03] hover:shadow-[0_15px_40px_rgba(0,0,0,0.09)] sm:p-7"
    >

      {/* CORNER DECORATION */}

      <span className="absolute left-0 top-0 h-7 w-7 border-l border-t border-[#303030] transition-all duration-500 group-hover:h-11 group-hover:w-11 group-hover:border-[#fcca03]" />

      <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-[#303030] transition-all duration-500 group-hover:h-11 group-hover:w-11 group-hover:border-[#fcca03]" />

      {/* CARD TOP */}

      <div className="flex items-start justify-between">

        <span className="text-[35px] font-extrabold leading-none tracking-[-2px] text-[#fcca03]">
          {item.year}
        </span>

        <motion.div
          whileHover={
            shouldReduceMotion
              ? {}
              : { rotate: -8, scale: 1.1 }
          }
          className="flex h-12 w-12 items-center justify-center bg-[#303030] text-[#fcca03] transition-colors duration-300 group-hover:bg-[#fcca03] group-hover:text-[#303030]"
        >
          <Icon size={25} strokeWidth={1.5} />
        </motion.div>

      </div>

      {/* CARD CONTENT */}

      <span className="mt-6 block text-[10px] font-bold uppercase tracking-[2px] text-[#b38d00]">
        {item.subtitle}
      </span>

      <h3 className="mt-2 text-[18px] font-extrabold uppercase leading-snug text-[#303030] sm:text-[20px]">
        {item.title}
      </h3>

      <span className="mt-3 block h-[2px] w-9 bg-[#fcca03] transition-all duration-500 group-hover:w-16" />

      <p className="mt-4 text-[12px] leading-[1.9] text-[#888888] sm:text-[13px]">
        {item.description}
      </p>

      {/* BOTTOM LABEL */}

      <div className="mt-6 flex items-center justify-between border-t border-[#eeeeee] pt-4">

        <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#aaaaaa]">
          {milestoneLabel} {item.number}
        </span>

        <ArrowUpRight
          size={18}
          className="text-[#303030] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d4a500]"
        />

      </div>

    </motion.article>
  );
}
