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
      className="relative w-full overflow-hidden border-t-2 border-[#0d73fc] bg-white py-8 sm:py-12 lg:py-16"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#0d73fc]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#0d73fc]/[0.07] blur-[100px]" />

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
            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#0d73fc]" />

            {/* BOTTOM RIGHT CORNER */}
            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#0d73fc]" />

            <span className="mb-3 block text-[13px] font-bold uppercase tracking-[3px] text-[#0d73fc]">
              {journeyContent.eyebrow}
            </span>

            <h2 className="text-[27px] font-bold uppercase leading-tight tracking-tight text-[#303030] sm:text-[32px] md:text-[36px]">
              {journeyContent.title}
            </h2>

            <p className="mt-6 max-w-[650px] text-[15px] italic leading-[25px] text-[#888888] sm:mt-9 sm:text-[15px] sm:leading-[27px]">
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
              className="h-full w-full bg-[#0d73fc]"
            />
          </div>

          {/* MOBILE TIMELINE LINE */}

          <div className="absolute bottom-8 left-[15px] top-8 w-[2px] bg-[#0d73fc]/40 lg:hidden" />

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
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="relative grid grid-cols-[32px_1fr] items-center gap-5 lg:grid-cols-[1fr_80px_1fr] lg:gap-0"
                >
                  {/* LEFT SIDE */}

                  <div className="hidden min-w-0 lg:col-start-1 lg:flex lg:items-center lg:justify-end lg:pr-10">
                    {isEven ? (
                      <JourneyCard
                        item={item}
                        Icon={Icon}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    ) : (
                      <JourneyImage
                        image={item.image}
                        index={index}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}
                  </div>

                  {/* CENTER TIMELINE MARKER */}

                  <div className="relative z-10 flex justify-center lg:col-start-2">
                    <motion.div
                      whileHover={shouldReduceMotion ? {} : { scale: 1.15 }}
                      className="flex h-[32px] w-[32px] items-center justify-center rounded-full border-[5px] border-white bg-[#0d73fc] shadow-[0_0_0_2px_#0d73fc] sm:h-[38px] sm:w-[38px]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#303030]" />
                    </motion.div>
                  </div>

                  {/* RIGHT SIDE */}

                  <div className="hidden min-w-0 lg:col-start-3 lg:flex lg:items-center lg:justify-start lg:pl-10">
                    {isEven ? (
                      <JourneyImage
                        image={item.image}
                        index={index}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    ) : (
                      <JourneyCard
                        item={item}
                        Icon={Icon}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}
                  </div>

                  {/* MOBILE CONTENT */}

                  <div className="flex min-w-0 flex-col gap-5 lg:hidden">
                    <JourneyCard
                      item={item}
                      Icon={Icon}
                      shouldReduceMotion={shouldReduceMotion}
                    />

                    <JourneyImage
                      image={item.image}
                      index={index}
                      shouldReduceMotion={shouldReduceMotion}
                    />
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
      className="group relative w-full overflow-hidden border border-[#eeeeee] bg-white p-5 shadow-[0_5px_25px_rgba(0,0,0,0.045)] transition-all duration-500 hover:border-[#0d73fc] hover:shadow-[0_15px_40px_rgba(0,0,0,0.09)] sm:p-7"
    >
      {/* CORNER DECORATION */}

      <span className="absolute left-0 top-0 h-7 w-7 border-l border-t border-[#303030] transition-all duration-500 group-hover:h-11 group-hover:w-11 group-hover:border-[#0d73fc]" />

      <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-[#303030] transition-all duration-500 group-hover:h-11 group-hover:w-11 group-hover:border-[#0d73fc]" />

      {/* CARD TOP */}

      <div className="flex items-start justify-between">
        <span className="text-[35px] font-bold leading-none tracking-[-2px] text-[#0d73fc]">
          {item.year}
        </span>

        <motion.div
          whileHover={shouldReduceMotion ? {} : { rotate: -8, scale: 1.1 }}
          className="flex h-12 w-12 items-center justify-center bg-[#303030] text-[#0d73fc] transition-colors duration-300 group-hover:bg-[#0d73fc] group-hover:text-[#303030]"
        >
          <Icon size={25} strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* CARD CONTENT */}

      <span className="mt-6 block text-[13px] font-bold uppercase tracking-[2px] text-[#0d73fc]">
        {item.subtitle}
      </span>

      <h3 className="mt-2 text-[18px] font-bold uppercase leading-snug text-[#303030] sm:text-[20px]">
        {item.title}
      </h3>

      <span className="mt-3 block h-[2px] w-9 bg-[#0d73fc] transition-all duration-500 group-hover:w-16" />

      <p className="mt-4 text-[15px] leading-[1.9] text-[#888888] sm:text-[15px]">
        {item.description}
      </p>

      {/* BOTTOM LABEL */}

      <div className="mt-6 flex items-center justify-between border-t border-[#eeeeee] pt-4">
        <span className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#aaaaaa]">
          {milestoneLabel} {item.number}
        </span>

        <ArrowUpRight
          size={18}
          className="text-[#303030] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0d73fc]"
        />
      </div>
    </motion.article>
  );
}

function JourneyImage({
  image,
  index,
  shouldReduceMotion,
}: {
  image: string;
  index: number;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, y: 35 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? {} : { y: -7 }}
      className="group relative w-full max-w-[100%] overflow-hidden border border-[#eeeeee] bg-[#f5f8fc] p-2 shadow-[0_10px_35px_rgba(0,0,0,0.07)]"
    >
      {/* IMAGE */}

      <div className="relative h-[230px] overflow-hidden sm:h-[100%]">
        <img
          src={image}
          alt={`Our journey milestone ${index + 1}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* BLUE OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#071d38]/60 via-transparent to-[#0d73fc]/10 opacity-70 transition-opacity duration-500 group-hover:opacity-40" />

        {/* IMAGE NUMBER */}

        <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center border border-white/50 bg-[#0d73fc] text-sm font-bold text-white shadow-lg">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* TOP CORNER */}

        <span className="absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-white/80" />
      </div>
    </motion.div>
  );
}
