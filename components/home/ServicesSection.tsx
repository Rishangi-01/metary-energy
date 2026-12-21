"use client";

import { motion } from "framer-motion";
import { Factory, BatteryCharging, Globe2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteData } from "@/data";

const iconByName = { factory: Factory, battery: BatteryCharging, globe: Globe2 };
const services = siteData.plans.items.slice(0, 3).map((service) => ({
  ...service,
  icon: iconByName[service.icon as keyof typeof iconByName],
  description: service.text,
  href: `/services/service-details`,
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
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12 w-full"
    >
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 flex max-w-[600px] flex-col items-center text-center sm:mb-12"
        >
          {/* Heading Corner Decoration */}
          <div className="relative px-8 py-3">
            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#fcca03]" />

            <h2 className="text-[27px] font-extrabold uppercase leading-tight tracking-tight text-[#303030] sm:text-[32px] md:text-[36px]">
              {`${siteData.plans.title} ${siteData.plans.highlight}`}
            </h2>
            {/* Description */}
            <p className="mt-6 max-w-[650px] italic text-[12px] leading-[25px] text-[#888888] sm:mt-9 sm:text-[13px] sm:leading-[27px]">
              {siteData.plans.text}
            </p>
          </div>
        </motion.div>

        {/* SERVICES CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -9,
                  transition: { duration: 0.3 },
                }}
                className="group relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden border border-[#eeeeee] bg-white px-6 py-10 text-center shadow-[0_5px_25px_rgba(0,0,0,0.055)] transition-shadow duration-500 hover:shadow-[0_15px_45px_rgba(0,0,0,0.11)] sm:min-h-[330px] lg:min-h-[320px] lg:px-7"
              >
                {/* TOP LEFT CORNER */}
                <span className="absolute left-4 top-4 h-8 w-8 border-l border-t border-[#303030] transition-all duration-500 group-hover:left-0 group-hover:top-0 group-hover:h-12 group-hover:w-12 group-hover:border-[#fcca03]" />

                {/* BOTTOM RIGHT CORNER */}
                <span className="absolute bottom-4 right-4 h-8 w-8 border-b border-r border-[#303030] transition-all duration-500 group-hover:bottom-0 group-hover:right-0 group-hover:h-12 group-hover:w-12 group-hover:border-[#fcca03]" />

                {/* HOVER BACKGROUND */}
                <div className="absolute inset-x-0 bottom-0 h-0 bg-[#fcca03]/[0.045] transition-all duration-500 group-hover:h-full" />

                {/* CARD CONTENT */}
                <div className="relative z-10 flex flex-col items-center">
                  {/* ICON */}
                  <motion.div
                    whileHover={{
                      scale: 1.12,
                      rotate: -5,
                    }}
                    transition={{ duration: 0.3 }}
                    className="mb-5 flex h-16 w-16 items-center justify-center text-[#303030] transition-colors duration-300 group-hover:text-[#d39f00]"
                  >
                    <Icon size={49} strokeWidth={1.35} />
                  </motion.div>

                  {/* TITLE */}
                  <h3 className="text-[15px] font-semibold uppercase tracking-[-0.3px] text-[#303030] transition-colors duration-300 group-hover:text-black sm:text-base">
                    {service.title}
                  </h3>

                  {/* SMALL UNDERLINE */}
                  <span className="mt-3 h-[2px] w-8 bg-[#303030] transition-all duration-500 group-hover:w-16 group-hover:bg-[#fcca03]" />

                  {/* DESCRIPTION */}
                  <p className="mt-5 max-w-[270px] text-[12px] leading-[23px] text-[#929292] sm:text-[13px]">
                    {service.description}
                  </p>

                  {/* BUTTON */}
                  <Link
                    href={service.href}
                    className="group/button mt-7 inline-flex min-w-[113px] items-center justify-center gap-2 bg-[#fcca03] px-6 py-3 text-[12px] font-bold text-[#303030] transition-all duration-300 hover:bg-[#303030] hover:text-white"
                  >
                    {siteData.plans.learnMoreLabelTemplate}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
