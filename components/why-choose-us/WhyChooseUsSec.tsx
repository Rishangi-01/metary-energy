
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Factory,
  BatteryCharging,
  Globe2,
  Wind,
} from "lucide-react";
import { projectContentData, siteData } from "@/data";
const content = projectContentData.uiCopy.whyChooseUs;

const iconByName = { factory: Factory, battery: BatteryCharging, globe: Globe2, wind: Wind };
const features = siteData.whyChooseUs.items.map((feature) => ({
  ...feature,
  title: feature.title.join(" "),
  description: feature.text.join(" "),
  icon: iconByName[feature.icon as keyof typeof iconByName],
}));

export default function WhyChooseUsSec() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.8fr] lg:gap-12 xl:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative lg:-mt-20"
          >
            {/* HEADING FRAME */}
            <div className="relative inline-block px-5 py-4">

              {/* TOP LEFT CORNER */}
              <motion.span
                initial={{ height: 0 }}
                whileInView={{ height: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="absolute left-0 top-0 w-[2px] bg-[#fcca03]"
              />

              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute left-0 top-0 h-[2px] bg-[#fcca03]"
              />

              {/* BOTTOM RIGHT CORNER */}
              <motion.span
                initial={{ height: 0 }}
                whileInView={{ height: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="absolute bottom-0 right-0 w-[2px] bg-[#fcca03]"
              />

              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute bottom-0 right-0 h-[2px] bg-[#fcca03]"
              />

              <motion.h2
                variants={fadeUp}
                className="whitespace-nowrap text-[29px] font-extrabold uppercase leading-tight tracking-[-1px] text-[#303030] sm:text-[36px] lg:text-[34px] xl:text-[38px]"
              >
                {content.eyebrow}
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-1 text-[11px] font-medium uppercase tracking-[0.4px] text-[#999999] sm:text-[12px]"
              >
                {content.title}
              </motion.p>
            </div>

            {/* DESCRIPTION */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-[430px] text-[13px] leading-[25px] text-[#999999] sm:text-[14px] sm:leading-[26px]"
            >
              {content.description}
            </motion.p>
          </motion.div>

          {/* RIGHT FEATURES GRID */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-9 lg:gap-x-8 xl:gap-x-10"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group flex items-start gap-4 sm:gap-5"
                >
                  {/* ICON BOX */}
                  <motion.div
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            y: -5,
                            rotate: -4,
                            transition: { duration: 0.3 },
                          }
                    }
                    className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-sm bg-[#f5f5f5] transition-all duration-500 group-hover:bg-[#fcca03] sm:h-[76px] sm:w-[76px]"
                  >
                    <Icon
                      size={37}
                      strokeWidth={1.35}
                      className="relative z-10 text-[#303030] transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* HOVER EFFECT */}
                    <span className="absolute inset-0 translate-y-full bg-[#fcca03] transition-transform duration-500 group-hover:translate-y-0" />
                  </motion.div>

                  {/* FEATURE CONTENT */}
                  <div className="flex-1 pt-0.5">

                    <h3 className="text-[14px] font-bold uppercase leading-snug tracking-[-0.2px] text-[#303030] transition-colors duration-300 group-hover:text-[#a47f00] sm:text-[15px]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-[12px] leading-[23px] text-[#999999] transition-colors duration-300 group-hover:text-[#666666] sm:text-[13px] sm:leading-[24px]">
                      {feature.description}
                    </p>

                    {/* SMALL ACCENT LINE */}
                    <span className="mt-3 block h-[2px] w-0 bg-[#fcca03] transition-all duration-500 group-hover:w-10" />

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
