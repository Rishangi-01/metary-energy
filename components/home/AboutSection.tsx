
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data";

const projects = siteData.about.homeProjects;

export default function AboutUs() {
  const [activeProject, setActiveProject] = useState(2);
  const shouldReduceMotion = useReducedMotion();

  const activeImage = projects.find(
    (project) => project.id === activeProject
  )!;

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#303030] py-8 sm:py-10 lg:py-12 w-full"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-[30px]">

          {/* LEFT CONTENT */}
          <div className="relative flex flex-col justify-between">

            {/* Top corner decoration */}
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="absolute -left-1 -top-3 h-[34px] w-[34px] border-l-2 border-t-2 border-[#fcca03] sm:-left-5 sm:-top-4"
            />

            <div className="relative z-10">

              {/* Heading */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <span className="mb-4 block text-xs font-bold uppercase tracking-[3px] text-[#fcca03] sm:text-sm">
                  {siteData.about.eyebrow}
                </span>

                <h2 className="max-w-[650px] text-[30px] font-extrabold uppercase leading-[1.2] tracking-[-0.8px] text-white sm:text-[38px] lg:text-[36px] xl:text-[40px]">
                  {siteData.about.title}{" "}
                  <span className="text-[#fcca03]">
                    {siteData.about.highlight}
                  </span>
                </h2>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-7 max-w-[600px] text-[14px] leading-[1.9] text-white/75 sm:text-[15px]"
              >
                {siteData.about.homeText}
              </motion.p>

              {/* Button */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
                className="mt-9"
              >
                <motion.a
                  href={siteData.about.button.href}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -4,
                          boxShadow: "0px 12px 25px rgba(252,202,3,0.2)",
                        }
                  }
                  whileTap={{ scale: 0.96 }}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-3 bg-[#fcca03] px-8 py-3 text-sm font-bold text-[#303030] transition-colors duration-300 hover:bg-white"
                >
                  {siteData.about.button.label}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </motion.a>
              </motion.div>
            </div>

            {/* Bottom image thumbnails */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 grid grid-cols-2 gap-3 sm:gap-[10px] lg:mt-12 lg:pr-0"
            >
              {projects.slice(0, 2).map((project, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveProject(project.id)}
                  aria-label={`View ${project.title}`}
                  aria-pressed={activeProject === project.id}
                  className={`group relative aspect-[1.55/1] overflow-hidden text-left outline-none ${
                    activeProject === project.id
                      ? "ring-2 ring-[#fcca03] ring-offset-2 ring-offset-[#303030]"
                      : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/30" />

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#fcca03] transition-all duration-500 group-hover:w-full" />
                </button>
              ))}
            </motion.div>

            {/* Bottom corner decoration */}
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-4 right-0 lg:-right-[17px] hidden h-[34px] w-[34px] border-b-2 border-r-2 border-[#fcca03] lg:block"
            />

          </div>

          {/* RIGHT FEATURED IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 50,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative min-h-[350px] overflow-hidden sm:min-h-[480px] lg:min-h-[545px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={activeImage.image}
                  alt={activeImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Image overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Image bottom label */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-7">
              <div>
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[3px] text-[#fcca03] sm:text-xs">
                  {siteData.about.homeProjectLabel}
                </span>
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {activeImage.title}
                </h3>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#fcca03] text-[#303030]">
                <ArrowUpRight size={21} />
              </span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
