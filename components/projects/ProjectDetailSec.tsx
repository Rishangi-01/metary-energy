
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Phone,
  Zap,
  ShieldCheck,
  Settings,
  Leaf,
  TrendingUp,
  Layers3,
  Clock3,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";

// ==========================================
// PROJECT DATA
// ==========================================

import { projectContentData } from "@/data";

const projects = projectContentData["projects/ProjectDetailSec"].projects;

// ==========================================
// PROJECT DETAILS
// ==========================================

const projectDetails = projectContentData["projects/ProjectDetailSec"].projectDetails;
const content = projectContentData.uiCopy.projectDetail;
const routes = projectContentData.uiCopy.routes;

// ==========================================
// FEATURES
// ==========================================

const features = [
  {
    icon: Zap,
    title: "ADVANCED TECHNOLOGY",
    description:
      "Modern technologies designed to deliver efficient and dependable project solutions.",
  },
  {
    icon: ShieldCheck,
    title: "QUALITY ASSURANCE",
    description:
      "A strong focus on quality, safety and reliable project execution.",
  },
  {
    icon: Leaf,
    title: "SUSTAINABLE APPROACH",
    description:
      "Environment-conscious solutions that support a greener future.",
  },
  {
    icon: Settings,
    title: "SMART SOLUTIONS",
    description:
      "Innovative systems tailored to meet changing energy requirements.",
  },
];

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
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

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function ProjectDetailSec() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const slug = pathname.split("/").filter(Boolean).pop() || "";

  const currentProject =
    projects.find((project) => project.href.endsWith(`/${slug}`)) ||
    projects[0];

  const details =
    projectDetails[slug as keyof typeof projectDetails] ||
    projectDetails["solar-power-plant"];

  const relatedProjects = projects
    .filter((project) => project.id !== currentProject.id)
    .slice(0, 3);

  return (
    <section
      id="project-details"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12 w-full"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* MAIN CONTENT GRID */}

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_370px]">

          {/* LEFT CONTENT */}

          <div className="min-w-0">

            {/* PROJECT HEADER */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#fcca03]/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#927000]">
                  {currentProject.category}
                </span>
              </div>

              <h1 className="mt-5 text-[28px] font-extrabold uppercase leading-[1.2] tracking-[-0.8px] text-[#303030] sm:text-[36px] lg:text-[42px]">
                {currentProject.title}
              </h1>

              <h2 className="mt-3 max-w-[650px] text-[15px] font-semibold leading-relaxed text-[#777777] sm:text-[17px]">
                {details.subtitle}
              </h2>

              <span className="mt-5 block h-[3px] w-14 bg-[#fcca03]" />
            </motion.div>

            {/* MAIN PROJECT IMAGE */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? {}
                  : { opacity: 0, scale: 0.96 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative mt-9 aspect-[16/9] overflow-hidden bg-[#eeeeee]"
            >
              <Image
                src={currentProject.image}
                alt={currentProject.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* IMAGE LABEL */}

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
                <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#fcca03]">
                  {content.featured}
                </span>

                <h3 className="mt-2 text-xl font-extrabold uppercase text-white sm:text-2xl">
                  {currentProject.title}
                </h3>

                <p className="mt-2 text-[11px] font-medium text-white/70 sm:text-xs">
                  {content.tagline}
                </p>
              </div>

              {/* CORNER DECORATION */}

              <span className="absolute right-0 top-0 h-12 w-12 border-r-[3px] border-t-[3px] border-[#fcca03]" />

              <span className="absolute bottom-0 left-0 h-12 w-12 border-b-[3px] border-l-[3px] border-[#fcca03]" />

            </motion.div>

            {/* PROJECT OVERVIEW */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-10"
            >
              <div className="flex items-center gap-3">
                <span className="h-7 w-[3px] bg-[#fcca03]" />

                <h3 className="text-[21px] font-extrabold uppercase text-[#303030] sm:text-[24px]">
                  {content.overview}
                </h3>
              </div>

              <p className="mt-5 text-[13px] leading-[2] text-[#858585] sm:text-[14px]">
                {currentProject.description}
              </p>

              <p className="mt-4 text-[13px] leading-[2] text-[#858585] sm:text-[14px]">
                {details.overview}
              </p>

              <p className="mt-4 text-[13px] leading-[2] text-[#858585] sm:text-[14px]">
                {details.details}
              </p>
            </motion.div>

            {/* PROJECT INFORMATION */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {/* CARD 1 */}

              <div className="group flex items-center gap-4 border border-[#eeeeee] bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#fcca03] hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#fcca03]/15 text-[#303030] transition-colors duration-300 group-hover:bg-[#fcca03]">
                  <Layers3 size={23} strokeWidth={1.6} />
                </div>

                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-[1px] text-[#999999]">
                    {content.category}
                  </span>

                  <h4 className="mt-1 text-[13px] font-bold text-[#303030]">
                    {currentProject.category}
                  </h4>
                </div>
              </div>

              {/* CARD 2 */}

              <div className="group flex items-center gap-4 border border-[#eeeeee] bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#fcca03] hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#fcca03]/15 text-[#303030] transition-colors duration-300 group-hover:bg-[#fcca03]">
                  <BriefcaseBusiness size={23} strokeWidth={1.6} />
                </div>

                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-[1px] text-[#999999]">
                    {content.scope}
                  </span>

                  <h4 className="mt-1 text-[13px] font-bold text-[#303030]">
                    {details.scope}
                  </h4>
                </div>
              </div>
            </motion.div>

            {/* KEY PROJECT HIGHLIGHTS */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              className="mt-10 border border-[#eeeeee] bg-[#fafafa] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#b38d00]">
                    {content.highlightsEyebrow}
                  </span>

                  <h3 className="mt-2 text-[20px] font-extrabold uppercase text-[#303030] sm:text-[23px]">
                    {content.highlightsTitle}
                  </h3>

                  <span className="mt-3 block h-[2px] w-10 bg-[#fcca03]" />
                </div>

                <div className="flex h-12 w-12 items-center justify-center border border-[#fcca03] bg-[#fcca03]/10 text-[#303030]">
                  <TrendingUp size={24} />
                </div>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                {details.highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    className="group flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-[#c49a00] transition-transform duration-300 group-hover:scale-125"
                    />

                    <span className="text-[12px] leading-6 text-[#777777] transition-colors duration-300 group-hover:text-[#303030]">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* BOTTOM CTA */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative mt-12 overflow-hidden bg-[#303030] p-7 sm:p-9"
            >
              {/* CTA DECORATIONS */}

              <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/[0.04]" />

              <div className="pointer-events-none absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-[#fcca03]/10 blur-[60px]" />

              <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#fcca03]">
                    {content.ctaHeading}
                  </span>

                  <h3 className="mt-3 text-[20px] font-extrabold uppercase leading-snug text-white sm:text-[23px]">
                    {content.similarProject}
                  </h3>

                  <p className="mt-3 max-w-[450px] text-[12px] leading-6 text-white/60">
                    {content.ctaDescription}
                  </p>
                </div>

                <Link
                  href={routes.contact}
                  className="group inline-flex shrink-0 items-center gap-3 bg-[#fcca03] px-6 py-4 text-[11px] font-bold uppercase tracking-wide text-[#303030] transition-all duration-300 hover:bg-white"
                >
                  {content.startProject}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>

          </div>

          {/* ==================================
              RIGHT SIDEBAR
          ================================== */}

          <aside className="relative z-20 w-full lg:sticky lg:top-24 lg:self-start">

            <div className="border border-[#eeeeee] bg-white shadow-[0_5px_30px_rgba(0,0,0,0.06)]">

              {/* SIDEBAR HEADER */}

              <div className="relative overflow-hidden bg-[#303030] px-6 py-7">
                <span className="absolute -right-8 -top-10 h-28 w-28 rounded-full border-[15px] border-white/[0.04]" />

                <span className="relative block text-[10px] font-bold uppercase tracking-[3px] text-[#fcca03]">
                  {content.portfolio}
                </span>

                <h3 className="relative mt-2 text-[21px] font-extrabold uppercase text-white">
                  {content.exploreProjects}
                </h3>

                <span className="relative mt-3 block h-[2px] w-10 bg-[#fcca03]" />

              </div>

              {/* PROJECT LIST */}

              <div className="divide-y divide-[#eeeeee]">
                {projects.map((project, index) => {
                  const isActive = currentProject.id === project.id;

                  return (
                    <Link
                      href={project.href}
                      key={index}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative flex gap-4 overflow-hidden p-4 transition-all duration-300 sm:p-5 ${
                        isActive
                          ? "bg-[#fcca03]/10"
                          : "hover:bg-[#fafafa]"
                      }`}
                    >
                      {/* ACTIVE INDICATOR */}

                      <span
                        className={`absolute bottom-0 left-0 top-0 w-[3px] bg-[#fcca03] transition-transform duration-300 ${
                          isActive
                            ? "scale-y-100"
                            : "scale-y-0 group-hover:scale-y-100"
                        }`}
                      />

                      {/* PROJECT IMAGE */}

                      <div className="relative h-[76px] w-[85px] shrink-0 overflow-hidden bg-[#eeeeee] sm:h-[82px] sm:w-[95px]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="100px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                      </div>

                      {/* PROJECT CONTENT */}

                      <div className="flex min-w-0 flex-1 flex-col justify-center">
                        <span className="text-[10px] font-bold tracking-[1px] text-[#b38d00]">
                          {content.projectLabel} {project.id}
                        </span>

                        <h4
                          className={`mt-1 text-[12px] font-extrabold uppercase leading-snug sm:text-[13px] ${
                            isActive
                              ? "text-[#a27e00]"
                              : "text-[#303030]"
                          }`}
                        >
                          {project.title}
                        </h4>

                        <p className="mt-2 line-clamp-2 text-[10px] leading-[1.7] text-[#999999]">
                          {project.category}
                        </p>
                      </div>

                      {/* ARROW */}

                      <ChevronRight
                        size={17}
                        className={`mt-auto shrink-0 transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-[#c49a00]"
                            : "text-[#aaaaaa] group-hover:translate-x-1 group-hover:text-[#c49a00]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {/* SIDEBAR FOOTER */}

              <div className="border-t border-[#eeeeee] bg-[#fafafa] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#fcca03] text-[#303030]">
                    <Phone size={19} />
                  </div>

                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[1px] text-[#999999]">
                      {content.assistance}
                    </span>

                    <Link
                      href={routes.contact}
                      className="mt-1 block text-[12px] font-bold text-[#303030] transition-colors hover:text-[#b38d00]"
                    >
                      {content.experts}
                    </Link>
                  </div>
                </div>

                <Link
                  href={routes.contact}
                  className="group mt-5 flex w-full items-center justify-center gap-2 bg-[#303030] px-4 py-3 text-[11px] font-bold uppercase tracking-[1px] text-white transition-colors duration-300 hover:bg-[#fcca03] hover:text-[#303030]"
                >
                  {content.contact}

                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}
