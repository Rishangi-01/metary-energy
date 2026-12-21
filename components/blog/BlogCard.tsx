
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { projectContentData } from "@/data";

const blogPosts = projectContentData["blog/BlogCard"].blogPosts;
const content = projectContentData.uiCopy.blogCard;

const POSTS_PER_PAGE = 6;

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

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

  const currentPosts = blogPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("blog")?.scrollIntoView({
      behavior: shouldReduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    setCurrentPage(1);
  }, []);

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

            <span className="absolute left-0 top-0 h-[26px] w-[26px] border-l border-t border-[#fcca03]" />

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
          key={currentPage}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {currentPosts.map((post, index) => (
            <motion.article
              key={post.id ?? index}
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
                    shouldReduceMotion ? {} : { scale: 1.09 }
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

                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/15" />

                <span className="absolute left-4 top-4 z-10 bg-[#fcca03] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[1px] text-[#303030]">
                  {post.category}
                </span>

                <span className="absolute bottom-0 right-0 z-10 flex h-12 w-12 items-center justify-center bg-[#303030] text-[12px] font-bold text-white transition-colors duration-300 group-hover:bg-[#fcca03] group-hover:text-[#303030]">
                  {post.id}
                </span>

                <span className="absolute bottom-0 left-0 z-10 h-8 w-8 border-b-2 border-l-2 border-[#fcca03] opacity-0 transition-all duration-500 group-hover:opacity-100" />

              </Link>

              {/* BLOG CONTENT */}

              <div className="relative flex flex-1 flex-col px-5 pb-6 pt-6 sm:px-6">

                <Link href={post.href}>
                  <h3 className="text-[16px] font-extrabold leading-[1.5] text-[#303030] transition-colors duration-300 group-hover:text-[#b38d00] sm:text-[17px]">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-3 text-[12px] leading-[1.9] text-[#929292] sm:text-[13px]">
                  {post.description}
                </p>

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

                <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-[#fcca03] transition-all duration-500 group-hover:h-10 group-hover:w-10" />

              </div>

            </motion.article>
          ))}
        </motion.div>

        {/* PAGINATION */}

        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-5 sm:mt-16">

            {/* PAGE INFORMATION */}

            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#999999]">
              Showing{" "}
              <span className="text-[#303030]">
                {startIndex + 1} -{" "}
                {Math.min(startIndex + POSTS_PER_PAGE, blogPosts.length)}
              </span>{" "}
              of{" "}
              <span className="text-[#303030]">
                {blogPosts.length}
              </span>{" "}
              Articles
            </p>

            {/* PAGINATION BUTTONS */}

            <div className="flex flex-wrap items-center justify-center gap-2">

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-11 w-11 items-center justify-center border border-[#eeeeee] bg-white text-[#303030] transition-all duration-300 hover:border-[#fcca03] hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={18} />
              </button>

              {/* PAGE NUMBERS */}

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`flex h-11 min-w-11 items-center justify-center border px-3 text-[12px] font-bold transition-all duration-300 ${
                      currentPage === page
                        ? "border-[#fcca03] bg-[#fcca03] text-[#303030]"
                        : "border-[#eeeeee] bg-white text-[#777777] hover:border-[#fcca03] hover:text-[#303030]"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              {/* NEXT */}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-11 w-11 items-center justify-center border border-[#eeeeee] bg-white text-[#303030] transition-all duration-300 hover:border-[#fcca03] hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={18} />
              </button>

            </div>

            {/* CURRENT PAGE */}

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#aaaaaa]">
              Page {currentPage} of {totalPages}
            </span>

          </div>
        )}

      </div>
    </section>
  );
}
