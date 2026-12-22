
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
      className="relative isolate w-full overflow-hidden bg-[#303030] py-16 sm:py-20 lg:py-28"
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
      <div className="absolute inset-0 -z-10 bg-black/75" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/40 via-transparent to-black/30" />

      {/* DECORATIVE AMBIENT LIGHT */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0d73fc]/[0.07] blur-[140px]" />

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
          className="mb-20 flex flex-col items-center text-center sm:mb-24 lg:mb-28"
        >
          {/* HEADING FRAME */}
          <div className="relative px-9 py-4 sm:px-12 sm:py-5">

            {/* TOP LEFT CORNER */}
            <span className="absolute left-0 top-0 h-[32px] w-[32px] border-l border-t border-[#0d73fc]" />

            {/* BOTTOM RIGHT CORNER */}
            <span className="absolute bottom-0 right-0 h-[32px] w-[32px] border-b border-r border-[#0d73fc]" />

            <p className="mb-3 text-[14px] font-semibold uppercase tracking-[2px] text-white/80 sm:text-[15px]">
              {testimonialContent.eyebrow}
            </p>

            <h2 className="text-[32px] font-bold uppercase tracking-tight text-white sm:text-[38px] md:text-[44px]">
              {`${testimonialContent.title} ${testimonialContent.highlight}`}
            </h2>

            <p className="mx-auto mt-8 max-w-[750px] text-[16px] italic leading-[28px] text-[#aaaaaa] sm:mt-9 sm:text-[17px] sm:leading-[30px]">
              {testimonialContent.text}
            </p>
          </div>

          {/* ACCENT LINE */}
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: 65 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 h-[4px] bg-[#0d73fc]"
          />
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-16 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-20 lg:grid-cols-3 lg:gap-9 xl:gap-10"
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
              className="group relative flex min-h-[320px] flex-col items-center bg-white px-7 pb-9 pt-16 text-center shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] sm:min-h-[340px] sm:px-8 sm:pb-10"
            >
              {/* BLUE BOTTOM BORDER */}
              <span className="absolute bottom-0 left-0 h-[4px] w-full bg-[#0d73fc]" />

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
                className="absolute -top-9 left-1/2 h-[76px] w-[76px] -translate-x-1/2 overflow-hidden rounded-full border-[3px] border-[#0d73fc] bg-white p-[3px] shadow-md"
              >
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="76px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* QUOTE ICON */}
              <Quote
                size={28}
                className="absolute right-6 top-6 text-[#0d73fc]/40 transition-all duration-300 group-hover:scale-125 group-hover:text-[#0d73fc]"
              />

              {/* RATING */}
              <div className="mb-5 flex items-center gap-1.5">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="#0d73fc"
                    stroke="#0d73fc"
                  />
                ))}
              </div>

              {/* TESTIMONIAL MESSAGE */}
              <p className="max-w-[370px] text-[16px] italic leading-[27px] text-[#888888] sm:text-[17px] sm:leading-[29px]">
                {testimonial.quote}
              </p>

              {/* DIVIDER */}
              <span className="my-7 h-[3px] w-14 bg-[#0d73fc] transition-all duration-500 group-hover:w-24" />

              {/* NAME */}
              <h3 className="text-[18px] font-bold uppercase tracking-[0.5px] text-[#303030] sm:text-[20px]">
                {testimonial.name}
              </h3>

              {/* DESIGNATION */}
              <p className="mt-2 text-[14px] font-medium text-[#999999] sm:text-[15px]">
                {testimonial.treatment}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* VIEW ALL BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 flex justify-center sm:mt-20 lg:mt-24"
        >
          <Link
            href={testimonialContent.homeButtonHref}
            className="group inline-flex min-h-[56px] items-center justify-center gap-4 bg-[#0d73fc] px-10 py-4 text-[16px] font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#303030] hover:text-white hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)] sm:px-12 sm:text-[17px]"
          >
            {testimonialContent.homeButtonLabel}

            <ArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
