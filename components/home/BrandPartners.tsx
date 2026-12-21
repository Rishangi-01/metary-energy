
"use client";

import Image from "next/image";
import { Suspense } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { siteData } from "@/data";

import "swiper/css";

const partners = siteData.site.partners;

export default function BrandPartners() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="partners"
      className="relative overflow-hidden border-y border-[#fcca03]/30 bg-[#303030] py-8 sm:py-10 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <Suspense fallback={<div className="partners-swiper h-[105px]" aria-hidden />}>
            <Swiper
            modules={[Autoplay]}
            slidesPerView={2}
            spaceBetween={25}
            loop={!shouldReduceMotion}
            speed={shouldReduceMotion ? 0 : 1800}
            allowTouchMove={!shouldReduceMotion}
            autoplay={
              shouldReduceMotion
                ? false
                : {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            breakpoints={{
              480: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 35,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 35,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 40,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 35,
              },
            }}
            className="partners-swiper"
          >
            {partners.map((partner, index) => (
              <SwiperSlide key={index}>
                <div className="group flex h-[85px] items-center justify-center px-2 sm:h-[95px] lg:h-[105px]">

                  <motion.div
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            scale: 1.08,
                            y: -3,
                          }
                    }
                    transition={{ duration: 0.3 }}
                    className="relative flex h-full w-full items-center justify-center bg-white p-3 transition-all duration-500 group-hover:bg-white/10 sm:p-4"
                  >
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={190}
                      height={90}
                      sizes="(max-width: 640px) 35vw, (max-width: 1024px) 20vw, 15vw"
                      className="h-auto max-h-[65px] w-full max-w-[165px] object-contain opacity-75 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-[75px] sm:max-w-[175px]"
                    />
                  </motion.div>

                </div>
              </SwiperSlide>
            ))}
            </Swiper>
          </Suspense>
        </motion.div>

      </div>

      {/* CUSTOM SWIPER STYLING */}
      <style jsx global>{`
        .partners-swiper {
          overflow: hidden;
          width: 100%;
        }

        .partners-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
          align-items: center;
        }

        .partners-swiper .swiper-slide {
          height: auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </section>
  );
}
