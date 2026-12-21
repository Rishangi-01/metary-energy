
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Phone,
  Zap,
  ShieldCheck,
  Settings,
  Headphones,
} from "lucide-react";

import { projectContentData } from "@/data";

const services = projectContentData["services/ServiceDetailSec"].services;

const features = projectContentData["services/ServiceDetailSec"].features;

const serviceDetails = projectContentData["services/ServiceDetailSec"].serviceDetails;
const content = projectContentData.uiCopy.serviceDetail;
const routes = projectContentData.uiCopy.routes;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ServiceDetails() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const slug = pathname.split("/").filter(Boolean).pop() || "";

  const currentService =
    serviceDetails[slug as keyof typeof serviceDetails] ||
    serviceDetails["commercial-equipment"];

  return (
    <section
      id="service-details"
      className="relative w-full border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_370px]">

          {/* LEFT CONTENT */}

          <div className="min-w-0">

            {/* TITLE */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >

              <h1 className="mt-3 text-[28px] font-extrabold uppercase leading-[1.2] tracking-[-0.8px] text-[#303030] sm:text-[34px] lg:text-[39px]">
                {currentService.title}
              </h1>

              <h2 className="mt-3 text-[15px] font-semibold text-[#777777] sm:text-[17px]">
                {currentService.subtitle}
              </h2>

              <span className="mt-5 block h-[3px] w-14 bg-[#fcca03]" />
            </motion.div>

            {/* MAIN IMAGE */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? {}
                  : { opacity: 0, scale: 0.96 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative mt-8 aspect-[16/9] overflow-hidden bg-[#eeeeee]"
            >
              <Image
                src={currentService.image}
                alt={currentService.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

              <span className="absolute bottom-5 left-5 border-l-[3px] border-[#fcca03] pl-4 text-[11px] font-bold uppercase tracking-[2px] text-white">
                {content.tagline}
              </span>

              <span className="absolute right-0 top-0 h-10 w-10 border-r-2 border-t-2 border-[#fcca03]" />
            </motion.div>

            {/* DESCRIPTION */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-9"
            >
              <h3 className="text-[21px] font-extrabold uppercase text-[#303030] sm:text-[23px]">
                {content.overview}
              </h3>

              <span className="mt-3 block h-[2px] w-10 bg-[#fcca03]" />

              <p className="mt-5 text-[13px] leading-[2] text-[#858585] sm:text-[14px]">
                {currentService.description}
              </p>

              <p className="mt-4 text-[13px] leading-[2] text-[#858585] sm:text-[14px]">
                {currentService.overview}
              </p>
            </motion.div>

            {/* KEY BENEFITS */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-10 border border-[#eeeeee] bg-[#fafafa] p-6 sm:p-8"
            >
              <h3 className="text-[20px] font-extrabold uppercase text-[#303030]">
                {content.benefits}
              </h3>

              <span className="mt-3 block h-[2px] w-10 bg-[#fcca03]" />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {currentService.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#c49a00]"
                    />

                    <span className="text-[12px] leading-6 text-[#777777]">
                      {benefit}
                    </span>
                  </div>
                ))}

              </div>
            </motion.div>

            {/* BOTTOM CTA */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-10 flex flex-col items-start justify-between gap-5 bg-[#303030] p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <h3 className="text-[19px] font-extrabold uppercase text-white">
                  {content.moreInfo}
                </h3>

                <p className="mt-2 text-[12px] leading-6 text-white/60">
                  {content.moreInfoDescription}
                </p>
              </div>

              <Link
                href={routes.contact}
                className="group inline-flex shrink-0 items-center gap-3 bg-[#fcca03] px-6 py-3 text-[12px] font-bold uppercase text-[#303030] transition-all duration-300 hover:bg-white"
              >
                {content.contact}
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

          </div>

          {/* RIGHT STICKY SIDEBAR */}

          <aside className="relative z-20 w-full lg:sticky lg:top-24 lg:self-start">

            <div className="border border-[#eeeeee] bg-white shadow-[0_5px_30px_rgba(0,0,0,0.06)]">

              {/* SIDEBAR HEADING */}

              <div className="relative overflow-hidden bg-[#303030] px-6 py-6">
                <span className="absolute -right-8 -top-10 h-28 w-28 rounded-full border-[15px] border-white/[0.04]" />

                <span className="relative block text-[10px] font-bold uppercase tracking-[3px] text-[#fcca03]">
                  {content.explore}
                </span>

                <h3 className="relative mt-2 text-[20px] font-extrabold uppercase text-white">
                  {content.services}
                </h3>

                <span className="relative mt-3 block h-[2px] w-10 bg-[#fcca03]" />
              </div>

              {/* SERVICE LIST */}

              <div className="divide-y divide-[#eeeeee]">

                {services.map((service, index) => {
                  const isActive = pathname === service.href;

                  return (
                    <Link
                      href={service.href}
                      key={index}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative flex gap-4 overflow-hidden p-4 transition-all duration-300 sm:p-5 ${
                        isActive
                          ? "bg-[#fcca03]/10"
                          : "hover:bg-[#fafafa]"
                      }`}
                    >

                      {/* ACTIVE INDICATOR */}

                      <span
                        className={`absolute bottom-0 left-0 top-0 w-[3px] bg-[#fcca03] transition-transform duration-300 ${
                          isActive
                            ? "scale-y-100"
                            : "scale-y-0 group-hover:scale-y-100"
                        }`}
                      />

                      {/* THUMBNAIL */}

                      <div className="relative h-[76px] w-[85px] shrink-0 overflow-hidden bg-[#eeeeee] sm:h-[82px] sm:w-[95px]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="100px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                      </div>

                      {/* DETAILS */}

                      <div className="flex min-w-0 flex-1 flex-col justify-center">

                        <span className="text-[10px] font-bold tracking-[1px] text-[#b38d00]">
                          {content.serviceLabel} {service.id}
                        </span>

                        <h4 className={`mt-1 text-[12px] font-extrabold uppercase leading-snug sm:text-[13px] ${
                          isActive
                            ? "text-[#a27e00]"
                            : "text-[#303030]"
                        }`}>
                          {service.title}
                        </h4>

                        <p className="mt-2 line-clamp-2 text-[10px] leading-[1.7] text-[#999999]">
                          {service.description}
                        </p>

                      </div>

                      {/* ARROW */}

                      <ChevronRight
                        size={17}
                        className={`mt-auto shrink-0 transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-[#c49a00]"
                            : "text-[#aaaaaa] group-hover:translate-x-1 group-hover:text-[#c49a00]"
                        }`}
                      />

                    </Link>
                  );
                })}

              </div>

              {/* SIDEBAR FOOTER */}

              <div className="border-t border-[#eeeeee] bg-[#fafafa] p-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#fcca03] text-[#303030]">
                    <Phone size={19} />
                  </div>

                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[1px] text-[#999999]">
                      {content.assistance}
                    </span>

                    <Link
                      href={routes.contact}
                      className="mt-1 block text-[12px] font-bold text-[#303030] hover:text-[#b38d00]"
                    >
                      {content.experts}
                    </Link>
                  </div>

                </div>

                <Link
                  href={routes.contact}
                  className="group mt-5 flex w-full items-center justify-center gap-2 bg-[#303030] px-4 py-3 text-[11px] font-bold uppercase tracking-[1px] text-white transition-colors duration-300 hover:bg-[#fcca03] hover:text-[#303030]"
                >
                  {content.contactExperts}

                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </div>

          </aside>

        </div>
      </div>
    </section>
  );
}
