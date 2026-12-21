"use client";

import { motion } from "framer-motion";
import { Factory, BatteryCharging, Globe2, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { projectContentData } from "@/data";

const services = projectContentData["services/ServicesCard"].services;
const serviceIcons = { Factory, BatteryCharging, Globe2 };
const serviceDetailsHref = projectContentData.uiCopy.routes.serviceDetails;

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

export default function ServicesCard() {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons];

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: {
                    duration: 0.35,
                    ease: "easeOut",
                  },
                }}
                className="group relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden border border-[#eaeaea] bg-white px-6 py-12 text-center shadow-[0_5px_25px_rgba(0,0,0,0.045)] transition-all duration-500 hover:border-[#fcca03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.11)] sm:min-h-[340px] lg:min-h-[330px] lg:px-7"
              >
                {/* Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-[0] transition-all duration-700 group-hover:scale-110 group-hover:opacity-[0.95]"
                  />
                </div>

                {/* White Overlay */}
                <div className="absolute inset-0 bg-white/80 transition-all duration-500 group-hover:bg-white/65" />


                {/* Animated Bottom Border */}
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fcca03] transition-all duration-700 ease-out group-hover:w-full" />

                {/* Top Left Corner */}
                <span className="absolute left-4 top-4 h-8 w-8 border-l border-t border-[#303030]/40 transition-all duration-500 group-hover:-left-0 group-hover:-top-0 group-hover:h-12 group-hover:w-12 group-hover:border-[#fcca03]" />

                {/* Bottom Right Corner */}
                <span className="absolute bottom-4 right-4 h-8 w-8 border-b border-r border-[#303030]/40 transition-all duration-500 group-hover:-bottom-0 group-hover:-right-0 group-hover:h-12 group-hover:w-12 group-hover:border-[#fcca03]" />

                {/* Decorative Number */}
                <span className="absolute right-6 top-5 select-none text-[48px] font-bold leading-none text-[#303030]/[0.045] transition-all duration-500 group-hover:text-[#fcca03]/25 group-hover:translate-y-1">
                  {service.id}
                </span>

                {/* Card Content */}
                <Link
                  href={serviceDetailsHref}
                  className="relative z-10 flex flex-col items-center"
                >
                  {/* Icon Background */}
                  <motion.div
                    whileHover={{
                      scale: 1.12,
                      rotate: -7,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 12,
                    }}
                    className="relative mb-6 flex h-[82px] w-[82px] items-center justify-center border border-[#eeeeee] bg-white text-[#303030] shadow-[0_5px_20px_rgba(0,0,0,0.035)] transition-all duration-500 group-hover:border-[#fcca03] group-hover:bg-[#fcca03] group-hover:text-black group-hover:shadow-[0_8px_25px_rgba(252,202,3,0.25)]"
                  >
                    <Icon
                      size={43}
                      strokeWidth={1.4}
                      className="transition-transform duration-500"
                    />

                    {/* Icon Glow */}
                    <span className="pointer-events-none absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-[15px] font-bold uppercase tracking-[0.3px] text-[#303030] transition-colors duration-300 group-hover:text-black sm:text-base">
                    {service.title}
                  </h3>

                  {/* Animated Underline */}
                  <div className="relative mt-4 h-[2px] w-12 overflow-hidden bg-[#e5e5e5]">
                    <span className="absolute inset-y-0 left-0 w-full -translate-x-full bg-[#fcca03] transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  </div>

                  {/* Description */}
                  <p className="mt-5 max-w-[280px] text-[12px] leading-[23px] text-[#929292] transition-colors duration-300 group-hover:text-[#555555] sm:text-[13px]">
                    {service.description}
                  </p>

                  {/* Decorative Arrow */}
                  <div className="mt-5 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-transparent text-[#303030] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:border-[#fcca03] group-hover:bg-[#fcca03] group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
