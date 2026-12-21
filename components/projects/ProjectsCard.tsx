
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MoveUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { siteData } from "@/data";

const projects = siteData.site.projectShowcase.items;
const projectContent = siteData.site.projectShowcase;

const PROJECTS_PER_PAGE = 6;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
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

export default function ProjectsCard() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const shouldReduceMotion = useReducedMotion();

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;

  const currentProjects = projects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE
  );

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
    setActiveProject(null);
  };

  useEffect(() => {
    setActiveProject(null);
  }, [currentPage]);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* PROJECTS GRID */}

        <motion.div
          key={currentPage}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
        >
          {currentProjects.map((project) => {
            const isActive = activeProject === project.id;

            return (
              <motion.article
                key={project.id}
                variants={cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -7,
                        transition: { duration: 0.3 },
                      }
                }
                onClick={() =>
                  setActiveProject(isActive ? null : project.id)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveProject(isActive ? null : project.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={projectContent.ariaLabelTemplate.replace(
                  "{0}",
                  project.title
                )}
                className={`group relative isolate flex aspect-[1.12/1] cursor-pointer flex-col justify-between overflow-hidden bg-[#303030] shadow-[0_5px_25px_rgba(0,0,0,0.08)] outline-none transition-shadow duration-500 hover:shadow-[0_18px_40px_rgba(0,0,0,0.16)] focus-visible:ring-2 focus-visible:ring-[#fcca03] focus-visible:ring-offset-4 sm:aspect-[1.05/1] lg:aspect-[0.8/1] ${
                  isActive ? "is-active" : ""
                }`}
              >
                {/* BACKGROUND IMAGE */}

                <motion.div
                  className="absolute inset-0 -z-20"
                  whileHover={shouldReduceMotion ? {} : { scale: 1.09 }}
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { scale: isActive ? 1.07 : 1 }
                  }
                  transition={{ duration: 0.7 }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </motion.div>

                {/* PROJECT ICON */}

                <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                  <span className="flex h-9 w-9 items-center justify-center border border-white/50 text-white transition-all duration-500 group-hover:border-[#fcca03] group-hover:bg-[#fcca03] group-hover:text-[#303030]">
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-500 group-hover:rotate-45"
                    />
                  </span>
                </div>

                {/* DARK OVERLAY */}

                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/10 to-black/60 transition-all duration-500 group-hover:from-black/35 group-hover:to-black/50" />

                {/* PROJECT TITLE */}

                <div className="relative z-10 px-5 pb-7 transition-all duration-500 group-hover:-translate-y-2 sm:px-6 sm:pb-8">
                  <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[2px] text-[#fcca03]">
                    {project.category}
                  </span>

                  <h3 className="max-w-[300px] text-[20px] font-extrabold uppercase leading-[1.3] tracking-[-0.4px] text-white sm:text-[21px] lg:text-[22px]">
                    {project.title}
                  </h3>

                  <span className="mt-3 block h-[2px] w-10 bg-[#fcca03] transition-all duration-500 group-hover:w-20" />
                </div>

                {/* PROJECT DESCRIPTION OVERLAY */}

                <div
                  className={`absolute inset-x-0 bottom-0 z-20 flex h-[50%] flex-col justify-center bg-[#000] px-5 py-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 sm:py-6 ${
                    isActive
                      ? "translate-y-0"
                      : "translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0"
                  }`}
                >
                  <span className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#fcca03]">
                    {project.category}
                  </span>

                  <p className="line-clamp-3 text-[12px] leading-[1.8] text-[#fff]/85 sm:text-[13px]">
                    {project.description}
                  </p>

                  <Link
                    href={project.href}
                    onClick={(event) => event.stopPropagation()}
                    className="group/link mt-4 inline-flex w-fit items-center gap-2 border-b border-[#303030]/60 pb-1 text-[11px] font-extrabold uppercase tracking-[1px] text-[#fff] transition-all duration-300 hover:gap-4"
                  >
                    {projectContent.projectViewLabel}
                    <MoveUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* PAGINATION */}

        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-14">

            {/* PREVIOUS BUTTON */}

            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-11 w-11 items-center justify-center border border-[#303030]/20 text-[#303030] transition-all duration-300 hover:border-[#fcca03] hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#303030]/20 disabled:hover:bg-transparent"
            >
              <ChevronLeft size={19} />
            </button>

            {/* PAGE NUMBERS */}

            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              const isCurrent = currentPage === page;

              return (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`flex h-11 min-w-11 items-center justify-center border px-3 text-[13px] font-bold transition-all duration-300 ${
                    isCurrent
                      ? "border-[#fcca03] bg-[#fcca03] text-[#303030]"
                      : "border-[#303030]/20 bg-white text-[#303030] hover:border-[#fcca03] hover:bg-[#fcca03]/10"
                  }`}
                >
                  {String(page).padStart(2, "0")}
                </button>
              );
            })}

            {/* NEXT BUTTON */}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-11 w-11 items-center justify-center border border-[#303030]/20 text-[#303030] transition-all duration-300 hover:border-[#fcca03] hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#303030]/20 disabled:hover:bg-transparent"
            >
              <ChevronRight size={19} />
            </button>

          </div>
        )}

        {/* PAGE INFORMATION */}

        {totalPages > 1 && (
          <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[2px] text-[#303030]/50">
            Page {currentPage} of {totalPages}
          </p>
        )}

      </div>
    </section>
  );
}
