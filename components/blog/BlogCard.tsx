
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  CalendarDays,
  UserRound,
  ArrowRight,
  Newspaper,
} from "lucide-react";

import { projectContentData } from "@/data";

const blogPosts = projectContentData["blog/BlogCard"].blogPosts;
const content = projectContentData.uiCopy.blogCard;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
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

export default function BlogCard() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="blog"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >

      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={cardVariants}
          className="mx-auto mb-12 flex max-w-[650px] flex-col items-center text-center sm:mb-14"
        >

          <div className="relative px-8 py-3">

            {/* TOP LEFT CORNER */}

            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

            {/* BOTTOM RIGHT CORNER */}

            <span className="absolute bottom-0 right-0 h-[26px] w-[26px] border-b border-r border-[#fcca03]" />

            <span className="mb-3 block text-[11px] font-bold uppercase tracking-[3px] text-[#c49a00]">
              {content.eyebrow}
            </span>

            <h2 className="text-[27px] font-extrabold uppercase leading-tight tracking-tight text-[#303030] sm:text-[32px] md:text-[36px]">
              {content.heading}
            </h2>

            <p className="mt-6 max-w-[650px] text-[12px] italic leading-[25px] text-[#888888] sm:mt-9 sm:text-[13px] sm:leading-[27px]">
              {content.description}
            </p>

          </div>
        </motion.div>

        {/* BLOG GRID */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >

          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -8,
                      transition: { duration: 0.3 },
                    }
              }
              className="group relative flex flex-col overflow-hidden border border-[#eeeeee] bg-white shadow-[0_5px_25px_rgba(0,0,0,0.045)] transition-all duration-500 hover:border-[#fcca03] hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
            >

              {/* BLOG IMAGE */}

              <Link
                href={post.href}
                aria-label={`Read ${post.title}`}
                className="relative block aspect-[16/10] overflow-hidden bg-[#eeeeee]"
              >

                <motion.div
                  className="absolute inset-0"
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { scale: 1.09 }
                  }
                  transition={{ duration: 0.7 }}
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </motion.div>

                {/* IMAGE OVERLAY */}

                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/15" />

                {/* CATEGORY BADGE */}

                <span className="absolute left-4 top-4 z-10 bg-[#fcca03] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[1px] text-[#303030]">
                  {post.category}
                </span>

                {/* BLOG NUMBER */}

                <span className="absolute bottom-0 right-0 z-10 flex h-12 w-12 items-center justify-center bg-[#303030] text-[12px] font-bold text-white transition-colors duration-300 group-hover:bg-[#fcca03] group-hover:text-[#303030]">
                  {post.id}
                </span>

                {/* IMAGE CORNER */}

                <span className="absolute bottom-0 left-0 z-10 h-8 w-8 border-b-2 border-l-2 border-[#fcca03] opacity-0 transition-all duration-500 group-hover:opacity-100" />

              </Link>

              {/* BLOG CONTENT */}

              <div className="relative flex flex-1 flex-col px-5 pb-6 pt-6 sm:px-6">

                {/* BLOG TITLE */}

                <Link href={post.href}>
                  <h3 className="text-[16px] font-extrabold leading-[1.5] text-[#303030] transition-colors duration-300 group-hover:text-[#b38d00] sm:text-[17px]">
                    {post.title}
                  </h3>
                </Link>

                {/* DESCRIPTION */}

                <p className="mt-3 text-[12px] leading-[1.9] text-[#929292] sm:text-[13px]">
                  {post.description}
                </p>

                {/* READ MORE */}

                <div className="mt-auto pt-6">

                  <span className="mb-4 block h-[2px] w-10 bg-[#eeeeee] transition-all duration-500 group-hover:w-full group-hover:bg-[#fcca03]" />

                  <Link
                    href={post.href}
                    className="group/link inline-flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[1px] text-[#303030] transition-colors duration-300 hover:text-[#b38d00]"
                  >
                    {content.readArticle}

                    <span className="flex h-7 w-7 items-center justify-center bg-[#fcca03] text-[#303030] transition-all duration-300 group-hover/link:bg-[#303030] group-hover/link:text-white">
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </span>

                  </Link>

                </div>

                {/* BOTTOM CORNER DECORATION */}

                <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-[#fcca03] transition-all duration-500 group-hover:h-10 group-hover:w-10" />

              </div>

            </motion.article>
          ))}

        </motion.div>

      </div>
    </section>
  );
}
