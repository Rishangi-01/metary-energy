
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { siteData } from "@/data";

const bannerData = siteData.site.pageBanners.serviceDetails;

interface PageBannerProps {
  title?: string;
  backgroundImage?: string;
  breadcrumbs?: {
    label: string;
    href?: string;
  }[];
}

export default function ServiceDetailsBanner({
  title = bannerData.title,
  backgroundImage = siteData.site.bannerImage,
  breadcrumbs = bannerData.breadcrumbs,
}: PageBannerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[145px] w-full items-center overflow-hidden bg-[#303030] sm:min-h-[155px] lg:min-h-[165px]">

      {/* BACKGROUND IMAGE */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={
          shouldReduceMotion
            ? {}
            : { scale: 1.12 }
        }
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src={backgroundImage}
          alt={siteData.site.bannerImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#303030]/90" />

      {/* SUBTLE GRADIENT */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/20 via-transparent to-black/10" />

      {/* BOTTOM ACCENT LINE */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#fcca03]"
      />

      {/* CONTENT */}
      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col items-start justify-center gap-5 py-8 sm:py-10 lg:py-12 sm:flex-row sm:items-center sm:justify-between px-5 sm:px-8 lg:px-12">

        {/* LEFT - PAGE TITLE */}
        <motion.div
          initial={
            shouldReduceMotion
              ? {}
              : { opacity: 0, x: -35 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative inline-flex items-center px-5 py-4"
        >

          {/* TOP LEFT CORNER */}
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute left-0 top-0 h-[34px] w-[34px] border-l-2 border-t-2 border-[#fcca03]"
          />

          {/* BOTTOM RIGHT CORNER */}
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute bottom-0 right-0 h-[34px] w-[34px] border-b-2 border-r-2 border-[#fcca03]"
          />

          <h1 className="relative text-[25px] font-extrabold uppercase leading-tight tracking-[-0.5px] text-white sm:text-[28px] lg:text-[30px]">
            {title}
          </h1>

        </motion.div>

        {/* RIGHT - BREADCRUMB */}
        <motion.nav
          aria-label={siteData.site.breadcrumbAriaLabel}
          initial={
            shouldReduceMotion
              ? {}
              : { opacity: 0, x: 35 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-wrap items-center gap-2 text-[13px] sm:gap-3 sm:text-[14px]"
        >

          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <div
                key={index}
                className="flex items-center gap-2 sm:gap-3"
              >

                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-white/75 transition-colors duration-300 hover:text-[#fcca03]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={
                      isLast
                        ? "font-medium text-white"
                        : "text-white/75"
                    }
                  >
                    {item.label}
                  </span>
                )}

                {!isLast && (
                  <ChevronRight
                    size={14}
                    strokeWidth={1.8}
                    className="text-[#fcca03]"
                  />
                )}

              </div>
            );
          })}

        </motion.nav>

      </div>
    </section>
  );
}
