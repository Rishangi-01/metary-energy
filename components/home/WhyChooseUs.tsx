
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Factory,
  BatteryCharging,
  Globe2,
  Wind,
  ArrowUpRight,
} from "lucide-react";
import { siteData } from "@/data";

const iconByName = {
  factory: Factory,
  battery: BatteryCharging,
  globe: Globe2,
  wind: Wind,
};

const features = siteData.whyChooseUs.items.map((feature) => ({
  ...feature,
  title: feature.title.join(" "),
  description: feature.text.join(" "),
  icon: iconByName[feature.icon as keyof typeof iconByName],
}));

export default function WhyChooseUs() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[#f8faff] py-14 sm:py-20 lg:py-26"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
          className="mx-auto mb-12 flex max-w-[750px] flex-col items-center text-center sm:mb-16"
        >
          <div className="relative px-8 py-3">
            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l-2 border-t-2 border-[#0d73fc]" />

            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b-2 border-r-2 border-[#0d73fc]" />

            <h2 className="text-[27px] font-bold uppercase leading-tight tracking-tight text-[#263247] sm:text-[32px] md:text-[36px]">
              {siteData.whyChooseUs.title}
            </h2>

            <p className="mt-6 max-w-[650px] text-[15px] leading-[25px] text-[#8490a0] sm:mt-8 sm:text-[15px] sm:leading-[27px]">
              {siteData.whyChooseUs.text}
            </p>
          </div>

          <span className="mt-5 h-[3px] w-14 rounded-full bg-[#0d73fc]" />
        </motion.div>

        {/* FEATURE CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -8,
                        transition: { duration: 0.3 },
                      }
                }
                className="group relative overflow-hidden rounded-xl border border-[#e8edf5] bg-white p-6 shadow-[0_4px_20px_rgba(30,60,100,0.04)] transition-all duration-500 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(13,115,252,0.12)] sm:p-8"
              >
                {/* TOP BLUE HOVER LINE */}
                <span className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-[#0d73fc] to-[#48a5ff] transition-all duration-500 group-hover:w-full" />

                {/* Decorative Background Circle */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#f5f8ff] transition-all duration-700 group-hover:scale-150 group-hover:bg-blue-50" />

                <div className="relative z-10">

                  {/* ICON ROW */}
                  <div className="mb-7 flex items-center justify-between">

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
                      className="flex h-[68px] w-[68px] items-center justify-center rounded-xl bg-gradient-to-br from-[#0d73fc] to-[#0754c7] text-white shadow-lg shadow-blue-200/60 transition-shadow duration-500 group-hover:shadow-blue-300/80"
                    >
                      <Icon size={32} strokeWidth={1.6} />
                    </motion.div>

                    {/* NUMBER */}
                    <span className="text-[38px] font-bold leading-none text-[#edf1f7] transition-colors duration-500 group-hover:text-blue-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* TITLE */}
                  <h3 className="text-[16px] font-bold uppercase leading-snug tracking-[0.2px] text-[#29364b] transition-colors duration-300 group-hover:text-[#0d73fc] sm:text-[18px]">
                    {feature.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-[14px] leading-[25px] text-[#8993a3] transition-colors duration-300 group-hover:text-[#64748b] sm:text-[15px] sm:leading-[26px]">
                    {feature.description}
                  </p>

                  {/* BOTTOM ACCENT */}
                  <div className="mt-6 flex items-center justify-between">
                    <span className="h-[3px] w-10 rounded-full bg-[#0d73fc] transition-all duration-500 group-hover:w-16" />

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.8}
                      className="text-[#b7c1d0] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0d73fc]"
                    />
                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
