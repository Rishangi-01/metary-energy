
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Eye,
  ArrowUpRight,
  Lightbulb,
  Leaf,
  Zap,
} from "lucide-react";
import { projectContentData, siteData } from "@/data";
const missionVisionTagline = projectContentData.uiCopy.missionVision.tagline;

const iconByName = { Target, Eye, Leaf, Zap };
const missionVisionData = siteData.about.missionVision.map((item) => ({
  ...item,
  icon: iconByName[item.icon as keyof typeof iconByName],
  secondaryIcon: iconByName[item.secondaryIcon as keyof typeof iconByName],
}));

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function MissionVisionSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="mission-vision"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {missionVisionData.map((item, index) => {
            const Icon = item.icon;
            const SecondaryIcon = item.secondaryIcon;
            const isDark = item.theme === "dark";

            return (
              <motion.article
                key={index}
                variants={cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -8,
                        transition: { duration: 0.35 },
                      }
                }
                className={`group relative flex min-h-[390px] flex-col overflow-hidden border p-7 shadow-[0_5px_25px_rgba(0,0,0,0.06)] transition-shadow duration-500 hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)] sm:min-h-[410px] sm:p-9 lg:p-10 ${
                  isDark
                    ? "border-[#303030] bg-[#303030] text-white"
                    : "border-[#fcca03] bg-[#fcca03] text-[#303030]"
                }`}
              >

                

                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] transition-transform duration-700 group-hover:scale-110 ${
                    isDark
                      ? "border-white/[0.035]"
                      : "border-black/[0.045]"
                  }`}
                />

                

                <span
                  className={`absolute left-0 top-0 h-10 w-10 border-l-2 border-t-2 transition-all duration-500 group-hover:h-16 group-hover:w-16 ${
                    isDark
                      ? "border-[#fcca03]"
                      : "border-[#303030]"
                  }`}
                />

                <span
                  className={`absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 transition-all duration-500 group-hover:h-16 group-hover:w-16 ${
                    isDark
                      ? "border-[#fcca03]"
                      : "border-[#303030]"
                  }`}
                />

                

                <div className="relative z-10 flex items-start justify-between">

                  

                  <motion.div
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : { scale: 1.1, rotate: -6 }
                    }
                    transition={{ duration: 0.3 }}
                    className={`flex h-[70px] w-[70px] items-center justify-center border transition-colors duration-500 ${
                      isDark
                        ? "border-white/15 bg-white/[0.04] text-[#fcca03]"
                        : "border-black/10 bg-black/[0.04] text-[#303030]"
                    }`}
                  >
                    <Icon size={38} strokeWidth={1.5} />
                  </motion.div>

                  

                  <span
                    className={`text-[35px] font-extrabold tracking-[-2px] ${
                      isDark
                        ? "text-white/[0.12]"
                        : "text-black/[0.12]"
                    }`}
                  >
                    {item.id}
                  </span>

                </div>

                

                <div className="relative z-10 mt-8">

                  <span
                    className={`mb-2 block text-[11px] font-bold uppercase tracking-[2.5px] ${
                      isDark
                        ? "text-[#fcca03]"
                        : "text-[#303030]/65"
                    }`}
                  >
                    {item.subtitle}
                  </span>

                  <h3
                    className={`text-[25px] font-extrabold uppercase tracking-[-0.5px] sm:text-[29px] ${
                      isDark ? "text-white" : "text-[#303030]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  

                  <span
                    className={`mt-4 block h-[3px] w-10 transition-all duration-500 group-hover:w-20 ${
                      isDark ? "bg-[#fcca03]" : "bg-[#303030]"
                    }`}
                  />

                  

                  <p
                    className={`mt-5 max-w-[490px] text-[13px] leading-[1.9] sm:text-[14px] ${
                      isDark
                        ? "text-white/65"
                        : "text-[#303030]/75"
                    }`}
                  >
                    {item.description}
                  </p>

                </div>

                

                <div className="relative z-10 mt-7 flex flex-col gap-3">

                  {item.points.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3"
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center ${
                          isDark
                            ? "bg-[#fcca03] text-[#303030]"
                            : "bg-[#303030] text-[#fcca03]"
                        }`}
                      >
                        <SecondaryIcon size={12} strokeWidth={2.5} />
                      </span>

                      <span
                        className={`text-[12px] font-medium sm:text-[13px] ${
                          isDark
                            ? "text-white/80"
                            : "text-[#303030]/85"
                        }`}
                      >
                        {point}
                      </span>
                    </div>
                  ))}

                </div>

                

                <div
                  className={`mt-8 h-px w-full ${
                    isDark
                      ? "bg-white/10"
                      : "bg-black/10"
                  }`}
                />

                

                <div className="relative z-10 mt-5 flex items-center justify-between">

                  <span
                    className={`text-[10px] font-bold uppercase tracking-[2px] ${
                      isDark
                        ? "text-white/45"
                        : "text-[#303030]/50"
                    }`}
                  >
                    {missionVisionTagline}
                  </span>

                  <motion.div
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : { rotate: 45, scale: 1.1 }
                    }
                    className={`flex h-9 w-9 items-center justify-center transition-colors duration-300 ${
                      isDark
                        ? "bg-[#fcca03] text-[#303030]"
                        : "bg-[#303030] text-[#fcca03]"
                    }`}
                  >
                    <ArrowUpRight size={19} />
                  </motion.div>

                </div>

              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
