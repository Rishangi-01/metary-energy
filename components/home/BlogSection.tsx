
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  UserRound,
  MessageCircle,
  Heart,
  Eye,
  ArrowUpRight,
} from "lucide-react";
import { siteData } from "@/data";

const blogs = siteData.blogs.homePosts;

export default function BlogSection() {
  const [activeBlog, setActiveBlog] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const selectedBlog = blogs[activeBlog];

  return (
    <section
      id="blog"
      className="relative overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col items-center text-center sm:mb-12"
        >
          <div className="relative px-8 py-3">

            {/* TOP LEFT CORNER */}
            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

            {/* BOTTOM RIGHT CORNER */}
            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#fcca03]" />

            <h2 className="text-[27px] font-extrabold uppercase tracking-tight text-[#303030] sm:text-[32px] md:text-[36px]">
              {siteData.blogs.homeHeading}
            </h2>
          <p className="mt-7 max-w-[650px] text-[12px] italic leading-[24px] text-[#999999] sm:text-[13px] sm:leading-[25px]">
            {siteData.blogs.homeDescription}
          </p>
          </div>

        </motion.div>

        {/* BLOG CONTENT */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">

          {/* LEFT FEATURED IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="group relative min-h-[350px] overflow-hidden bg-[#303030] sm:min-h-[440px] lg:min-h-[365px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBlog.id}
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 1.06,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 1.02,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.55,
                }}
                className="absolute inset-0"
              >
                <Image
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  fill
                  priority={activeBlog === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/15" />

            {/* DATE BADGE */}
            <div className="absolute left-0 top-0 z-20 flex h-[58px] w-[58px] flex-col items-center justify-center bg-[#fcca03] text-[#303030] sm:h-[64px] sm:w-[64px]">
              <span className="text-[24px] font-extrabold leading-none">
                {selectedBlog.date}
              </span>
              <span className="mt-0.5 text-[11px] font-bold">
                {selectedBlog.month}
              </span>
            </div>

            {/* IMAGE CONTENT */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${selectedBlog.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-7"
              >
                <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-[1.5px] text-[#fcca03]">
                  {selectedBlog.category}
                </span>

                <Link href={selectedBlog.href}>
                  <h3 className="max-w-[550px] text-[16px] font-extrabold uppercase leading-snug text-white transition-colors hover:text-[#fcca03] sm:text-[19px]">
                    {selectedBlog.title}
                  </h3>
                </Link>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT BLOG LIST */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.13,
                },
              },
            }}
            className="flex flex-col gap-4 sm:gap-5"
          >
            {blogs.map((blog, index) => {
              const isActive = activeBlog === index;

              return (
                <motion.button
                  key={index}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : 35,
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: shouldReduceMotion ? 0 : 0.65,
                      },
                    },
                  }}
                  type="button"
                  onClick={() => setActiveBlog(index)}
                  aria-pressed={isActive}
                  className={`group relative flex w-full cursor-pointer items-start gap-4 overflow-hidden border text-left transition-all duration-500 sm:gap-5 ${
                    isActive
                      ? "border-[#eeeeee] bg-white shadow-[0_5px_22px_rgba(0,0,0,0.07)]"
                      : "border-transparent bg-[#f5f5f5] hover:border-[#fcca03]/50 hover:bg-white hover:shadow-md"
                  }`}
                >
                  {/* DATE BOX */}
                  <div className="flex h-[55px] w-[55px] shrink-0 flex-col items-center justify-center bg-[#fcca03] text-[#303030] sm:h-[57px] sm:w-[57px]">
                    <span className="text-[23px] font-extrabold leading-none">
                      {blog.date}
                    </span>
                    <span className="mt-0.5 text-[10px] font-bold">
                      {blog.month}
                    </span>
                  </div>

                  {/* CARD DETAILS */}
                  <div className="min-w-0 flex-1 py-3 pr-3 sm:py-3.5 sm:pr-4">

                    {/* TITLE AND META */}
                    <div className="flex flex-col justify-between gap-2 xl:flex-row xl:items-center">
                      <h3
                        className={`line-clamp-1 text-[12px] font-bold uppercase leading-snug transition-colors duration-300 sm:text-[14px] ${
                          isActive
                            ? "text-[#303030]"
                            : "text-[#303030] group-hover:text-[#a47d00]"
                        }`}
                      >
                        {blog.title}
                      </h3>
                    </div>

                    {/* ACTIVE DESCRIPTION */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                            marginTop: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            marginTop: 12,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            marginTop: 0,
                          }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.35,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="line-clamp-3 text-[11px] leading-[21px] text-[#888888] sm:text-[12px] sm:leading-[22px]">
                            {blog.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                  {/* ACTIVE INDICATOR */}
                  <span
                    className={`absolute bottom-0 left-0 h-[3px] bg-[#fcca03] transition-all duration-500 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* VIEW ALL BLOGS BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex justify-center lg:mt-12"
        >
          <Link
            href={siteData.blogs.homeButtonHref}
            className="group inline-flex items-center gap-3 bg-[#fcca03] px-7 py-3.5 text-[12px] font-bold uppercase tracking-wide text-[#303030] transition-all duration-300 hover:-translate-y-1 hover:bg-[#303030] hover:text-white hover:shadow-lg"
          >
            {siteData.blogs.homeButtonLabel}

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
