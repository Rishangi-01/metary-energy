
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronUp } from "lucide-react";
import { siteData } from "@/data";

const slides = siteData.hero.slides.map((slide) => ({
  ...slide,
  subtitle: slide.eyebrow,
  title: slide.title.join(" "),
  description: slide.text,
}));

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const currentSlide = slides[activeSlide];

  const changeSlide = (index: number) => {
    setActiveSlide(index);
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[650px] w-full items-center justify-center overflow-hidden bg-[#303030] text-white md:min-h-[700px] lg:min-h-[calc(100svh-88px)]"
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={shouldReduceMotion ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${slides[0].image}')`,
          }}
        />
      </motion.div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-black/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/40 via-black/20 to-black/45" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/35 via-transparent to-black/15" />

      {/* SUBTLE AMBIENT LIGHT */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fcca03]/[0.06] blur-[120px]" />

      {/* HERO CONTENT */}
      <div className="relative mx-auto flex w-full max-w-[1450px] items-center justify-center px-6 py-28 sm:px-10 lg:px-24">

        {/* CORNER FRAME */}
        <div className="pointer-events-none absolute inset-x-6 inset-y-8 sm:inset-x-10 lg:inset-x-24 lg:inset-y-12">

          {/* TOP LEFT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute left-0 top-0 h-12 w-12 lg:left-[95px] lg:top-[20px] border-l-2 border-t-2 border-white/90 sm:h-[60px] sm:w-[60px]"
          />

          {/* TOP RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute right-0 top-0 h-12 w-12 lg:right-[95px] lg:top-[20px] border-r-2 border-t-2 border-white/90 sm:h-[60px] sm:w-[60px]"
          />

          {/* BOTTOM LEFT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-0 left-0 h-12 w-12 lg:left-[95px] lg:bottom-[20px] border-b-2 border-l-2 border-white/90 sm:h-[60px] sm:w-[60px]"
          />

          {/* BOTTOM RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute bottom-0 right-0 h-12 w-12 lg:right-[95px] lg:bottom-[20px] border-b-2 border-r-2 border-white/90 sm:h-[60px] sm:w-[60px]"
          />
        </div>

        {/* TEXT CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-[1000px] text-center">

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial="hidden"
              animate="visible"
              exit={{
                opacity: 0,
                y: -15,
                transition: { duration: 0.2 },
              }}
              className="flex flex-col items-center"
            >
              {/* SUBTITLE */}
              <motion.div
                variants={fadeUp}
                className="mb-6 flex items-center gap-3"
              >
                <span className="h-[2px] w-7 bg-[#fcca03]" />

                <span className="text-xs font-medium tracking-[2px] text-white/90 sm:text-base sm:tracking-[3px]">
                  {currentSlide.subtitle}
                </span>

                <span className="h-[2px] w-7 bg-[#fcca03]" />
              </motion.div>

              {/* MAIN HEADING */}
              <motion.h1
                variants={fadeUp}
                className="max-w-[1000px] text-[36px] font-extrabold uppercase leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[50px] xl:text-[55px]"
              >
                {currentSlide.title.split(" ").map((word, index) => (
                  <span
                    key={index}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </span>
                ))}
              </motion.h1>

              {/* DESCRIPTION */}
              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-[760px] text-sm font-normal leading-7 text-white/85 sm:mt-7 sm:text-base sm:leading-[30px] md:text-[17px]"
              >
                {currentSlide.description}
              </motion.p>

              {/* CTA BUTTON */}
              <motion.a
                variants={fadeUp}
                href={currentSlide.target}
                className="group relative mt-9 inline-flex min-h-[48px] items-center justify-center gap-3 overflow-hidden bg-[#fcca03] px-8 py-3.5 text-sm font-bold text-[#303030] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:mt-12 sm:min-h-[52px] sm:px-9"
              >
                <span className="relative z-10">
                  {currentSlide.button}
                </span>

                <ArrowUpRight
                  size={18}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
              </motion.a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* RIGHT SIDE SLIDER DOTS */}
      <div className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-4 sm:right-7 lg:right-9">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => changeSlide(index)}
            aria-label={`${siteData.hero.goToSlideLabel} ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className="group flex h-4 w-4 items-center justify-center"
          >
            <motion.span
              animate={{
                scale: activeSlide === index ? 1.15 : 1,
                backgroundColor:
                  activeSlide === index
                    ? "#ffffff"
                    : "transparent",
                borderColor:
                  activeSlide === index
                    ? "#ffffff"
                    : "rgba(255,255,255,0.8)",
              }}
              className="block h-[10px] w-[10px] rounded-full border transition-colors duration-300 group-hover:border-[#fcca03]"
            />
          </button>
        ))}
      </div>

      {/* BOTTOM RIGHT SCROLL TO TOP */}
      <motion.button
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        aria-label={siteData.hero.scrollToTopLabel}
        className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center bg-[#fcca03] text-[#303030] transition-all duration-300 hover:bg-white sm:h-12 sm:w-12"
      >
        <ChevronUp size={21} />
      </motion.button>
    </section>
  );
}
