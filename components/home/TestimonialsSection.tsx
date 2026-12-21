"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { siteData } from "@/data";
import Link from "next/link";

const testimonials = siteData.testimonials.items.slice(0, 3);
const testimonialContent = siteData.testimonials;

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
    y: 50,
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

export default function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#303030] py-8 sm:py-10 lg:py-12 w-full"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={
            siteData.Insurance.sections.Stats.variants.InsuranceStats1
              .backgroundImage
          }
          alt={
            siteData.Insurance.sections.Stats.variants.InsuranceStats1
              .backgroundAlt
          }
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#000000]/75" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#000000]/50 via-transparent to-[#000000]/50" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/40 via-transparent to-black/30" />

      {/* DECORATIVE AMBIENT LIGHT */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fcca03]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADING */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
          className="mb-20 flex flex-col items-center text-center sm:mb-24"
        >
          {/* HEADING FRAME */}
          <div className="relative px-8 py-3">
            {/* TOP LEFT CORNER */}
            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

            {/* BOTTOM RIGHT CORNER */}
            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#fcca03]" />

            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[1px] text-white/80 sm:text-[11px]">
              {testimonialContent.eyebrow}
            </p>

            <h2 className="text-[26px] font-extrabold uppercase tracking-tight text-white sm:text-[32px] md:text-[36px]">
              {`${testimonialContent.title} ${testimonialContent.highlight}`}
            </h2>
            <p className="mt-6 max-w-[650px] italic text-[12px] leading-[25px] text-[#888888] sm:mt-9 sm:text-[13px] sm:leading-[27px]">
              {testimonialContent.text}
            </p>
          </div>

          {/* ACCENT LINE */}
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-5 h-[3px] bg-[#fcca03]"
          />
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-16 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-16 lg:grid-cols-3 lg:gap-6 xl:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -9,
                      transition: { duration: 0.3 },
                    }
              }
              className="group relative flex min-h-[230px] flex-col items-center bg-white px-6 pb-7 pt-14 text-center shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] sm:min-h-[240px] sm:px-7"
            >
              {/* YELLOW BOTTOM BORDER */}
              <span className="absolute bottom-0 left-0 h-[3px] w-full bg-[#fcca03]" />

              {/* PROFILE IMAGE */}
              <motion.div
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.1,
                        rotate: 5,
                      }
                }
                transition={{ duration: 0.3 }}
                className="absolute -top-7 left-1/2 h-[60px] w-[60px] -translate-x-1/2 overflow-hidden rounded-full border-[2px] border-[#fcca03] bg-white p-[3px] shadow-md"
              >
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="60px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* QUOTE ICON */}
              <Quote
                size={22}
                className="absolute right-5 top-5 text-[#fcca03]/40 transition-all duration-300 group-hover:scale-125 group-hover:text-[#fcca03]"
              />

              {/* RATING */}
              <div className="mb-3 flex items-center gap-1">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <Star key={index} size={12} fill="#FCCA03" stroke="#FCCA03" />
                ))}
              </div>

              {/* TESTIMONIAL MESSAGE */}
              <p className="max-w-[330px] text-[12px] italic leading-[23px] text-[#929292] sm:text-[12px] sm:leading-[24px]">
                {testimonial.quote}
              </p>

              {/* DIVIDER */}
              <span className="my-6 h-[3px] w-12 bg-[#fcca03] transition-all duration-500 group-hover:w-20" />

              {/* NAME */}
              <h3 className="text-[12px] font-extrabold uppercase tracking-[0.3px] text-[#303030] sm:text-[13px]">
                {testimonial.name}
              </h3>

              {/* DESIGNATION */}
              <p className="mt-1.5 text-[11px] font-medium text-[#999999]">
                {testimonial.treatment}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-12 flex justify-center sm:mt-14"
      >
        <Link
          href={testimonialContent.homeButtonHref}
          className="group inline-flex min-h-[46px] items-center justify-center gap-3 bg-[#fcca03] px-8 py-3 text-[13px] font-bold text-[#303030] transition-all duration-300 hover:-translate-y-1 hover:bg-[#303030] hover:text-white hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)]"
        >
          {testimonialContent.homeButtonLabel}

          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </motion.div>
    </section>
  );
}
