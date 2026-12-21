"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { siteData } from "@/data";

const testimonials = [...siteData.testimonials.items];

const ITEMS_PER_PAGE = 6;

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

export default function TestimonialsCard() {
  const shouldReduceMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(testimonials.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentTestimonials = testimonials.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    document.getElementById("testimonials")?.scrollIntoView({
      behavior: shouldReduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#FFF] py-8 sm:py-10 lg:py-12 w-full"
    >
      {/* DECORATIVE AMBIENT LIGHT */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fcca03]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 pt-5">
        {/* TESTIMONIAL CARDS */}
        <motion.div
          key={currentPage}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-16 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-16 xl:sm:gap-y-12 lg:grid-cols-3 lg:gap-6 xl:gap-8"
        >
          {currentTestimonials.map((testimonial, index) => (
            <motion.div
              key={`${currentPage}-${index}`}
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

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
            {/* PREVIOUS BUTTON */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center border border-[#fcca03] text-[#303030] transition-all duration-300 hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronLeft size={18} />
            </button>

            {/* PAGE NUMBERS */}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-10 w-10 items-center justify-center border text-[13px] font-bold transition-all duration-300 ${
                    currentPage === page
                      ? "border-[#fcca03] bg-[#fcca03] text-[#303030]"
                      : "border-[#e5e5e5] bg-white text-[#777777] hover:border-[#fcca03] hover:bg-[#fcca03]/10"
                  }`}
                >
                  {page}
                </button>
              ),
            )}

            {/* NEXT BUTTON */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center border border-[#fcca03] text-[#303030] transition-all duration-300 hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* PAGINATION INFO */}
        {totalPages > 1 && (
          <p className="mt-5 text-center text-[11px] font-medium tracking-wide text-[#999999]">
            Showing {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, testimonials.length)} of{" "}
            {testimonials.length} testimonials
          </p>
        )}
      </div>
    </section>
  );
}
