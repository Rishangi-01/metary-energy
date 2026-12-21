
"use client";

import { useEffect, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

import {
  Users,
  BriefcaseBusiness,
  CalendarDays,
  Award,
} from "lucide-react";
import { siteData } from "@/data";

const iconByName = { users: Users, briefcase: BriefcaseBusiness, calendar: CalendarDays, award: Award };
const statsContent = siteData.Insurance.sections.Stats.variants.InsuranceStats1;
const statsData = statsContent.items.map((stat) => ({
  ...stat,
  value: Number(stat.value),
  title: stat.label,
  icon: iconByName[stat.icon as keyof typeof iconByName],
}));

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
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

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.25,
  });

  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative w-full overflow-hidden border-y-2 border-[#fcca03] bg-[#303030] py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#fcca03]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-14"
        >
          <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#fcca03]">
            {statsContent.heading}
          </span>

          <h2 className="mt-3 text-[27px] font-extrabold uppercase tracking-tight text-white sm:text-[32px] md:text-[36px]">
            {statsContent.title}
          </h2>

          <p className="mx-auto mt-4 max-w-[550px] text-[12px] leading-7 text-white/55 sm:text-[13px]">
            {statsContent.text}
          </p>

          <span className="mx-auto mt-5 block h-[3px] w-12 bg-[#fcca03]" />
        </motion.div>

        {/* STATS GRID */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {statsData.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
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
                className="group relative overflow-hidden border border-white/10 bg-white/[0.045] px-5 py-8 text-center transition-all duration-500 hover:border-[#fcca03] hover:bg-white/[0.09] hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] sm:py-9"
              >

                {/* CORNER DECORATIONS */}

                <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-[#fcca03]/50 transition-all duration-500 group-hover:h-10 group-hover:w-10 group-hover:border-[#fcca03]" />

                <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-[#fcca03]/50 transition-all duration-500 group-hover:h-10 group-hover:w-10 group-hover:border-[#fcca03]" />

                {/* ICON */}

                <motion.div
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { scale: 1.12, rotate: -6 }
                  }
                  className="mx-auto flex h-14 w-14 items-center justify-center border border-[#fcca03]/30 bg-[#fcca03]/10 text-[#fcca03] transition-all duration-300 group-hover:bg-[#fcca03] group-hover:text-[#303030]"
                >
                  <Icon size={27} strokeWidth={1.6} />
                </motion.div>

                {/* COUNTER */}

                <div className="mt-6 flex items-center justify-center">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    start={isInView}
                    reducedMotion={shouldReduceMotion}
                  />
                </div>

                {/* TITLE */}

                <h3 className="mt-3 text-[13px] font-bold uppercase tracking-[1px] text-white transition-colors duration-300 group-hover:text-[#fcca03]">
                  {stat.title}
                </h3>

                {/* UNDERLINE */}

                <span className="mx-auto mt-4 block h-[2px] w-8 bg-[#fcca03] transition-all duration-500 group-hover:w-14" />


              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

/* ANIMATED COUNTER */

function AnimatedCounter({
  value,
  suffix,
  start,
  reducedMotion,
}: {
  value: number;
  suffix: string;
  start: boolean;
  reducedMotion: boolean | null;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    if (reducedMotion) {
      setCount(value);
      return;
    }

    let frameId = 0;
    const duration = 1800;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(value * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [start, value, reducedMotion]);

  return (
    <span className="text-[39px] font-extrabold leading-none tracking-[-2px] text-white sm:text-[43px]">
      {count.toLocaleString("en-IN")}
      <span className="ml-1 text-[#fcca03]">{suffix}</span>
    </span>
  );
}
