
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa6";

import { projectContentData } from "@/data";

const blogData = projectContentData["blog/BlogDetailSec"].blogData;

const services = projectContentData["blog/BlogDetailSec"].services;
const content = projectContentData.uiCopy.blogDetail;
const routes = projectContentData.uiCopy.routes;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function BlogDetailSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#fcca03]/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_365px]">

          {/* =====================================
              LEFT SIDE - BLOG DETAILS
          ===================================== */}

          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={fadeUp}
            className="min-w-0"
          >

            {/* CATEGORY */}
            <div className="mb-5 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#fcca03]" />

              <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#b38d00]">
                {blogData.category}
              </span>
            </div>

            {/* BLOG TITLE */}
            <h1 className="max-w-[800px] text-[27px] font-extrabold leading-[1.3] tracking-[-0.7px] text-[#303030] sm:text-[34px] lg:text-[39px]">
              {blogData.title}
            </h1>

            {/* FEATURED IMAGE */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative mt-8 aspect-[16/9] overflow-hidden bg-[#eeeeee]"
            >
              <Image
                src={blogData.image}
                alt={blogData.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="absolute bottom-0 left-0 h-[4px] w-0 bg-[#fcca03] transition-all duration-700 group-hover:w-full" />
            </motion.div>

            {/* INTRODUCTION */}
            <div className="mt-8">
              <p className="border-l-[3px] border-[#fcca03] bg-[#fafafa] px-5 py-5 text-[14px] font-medium leading-[1.9] text-[#555555] sm:px-7">
                {blogData.introduction}
              </p>
            </div>

            {/* BLOG BODY */}
            <div className="mt-9 space-y-9">

              {blogData.content.map((section, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                >

                  <div className="mb-5 flex items-center gap-3">

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#fcca03] text-[12px] font-extrabold text-[#303030]">
                      0{index + 1}
                    </span>

                    <h2 className="text-[20px] font-bold leading-snug text-[#303030] sm:text-[23px]">
                      {section.heading}
                    </h2>

                  </div>

                  <div className="space-y-4 pl-0 sm:pl-12">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-[13px] leading-[2] text-[#858585] sm:text-[14px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                </motion.div>
              ))}

            </div>

          </motion.article>

          {/* =====================================
              RIGHT SIDE - STICKY SERVICE SIDEBAR
          ===================================== */}

          <aside className="relative w-full lg:sticky lg:top-24">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={fadeUp}
              className="border border-[#eeeeee] bg-white p-5 shadow-[0_5px_30px_rgba(0,0,0,0.05)] sm:p-6"
            >

              {/* SIDEBAR HEADING */}
              <div className="mb-7">

                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[2px] text-[#b38d00]">
                  {content.offerEyebrow}
                </span>

                <h2 className="text-[21px] font-extrabold uppercase text-[#303030]">
                  {content.servicesHeading}
                </h2>

                <span className="mt-3 block h-[3px] w-12 bg-[#fcca03]" />

              </div>

              {/* SERVICE LIST */}
              <div className="space-y-5">

                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                      hidden: { opacity: 0, x: 20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.5,
                          delay: index * 0.1,
                        },
                      },
                    }}
                  >

                    <Link
                      href={service.href}
                      className="group flex items-start gap-4 border-b border-[#eeeeee] pb-5 last:border-0 last:pb-0"
                    >

                      {/* SERVICE IMAGE */}
                      <div className="relative h-[90px] w-[95px] shrink-0 overflow-hidden bg-[#eeeeee] sm:h-[100px] sm:w-[105px]">

                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="110px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fcca03] transition-all duration-500 group-hover:w-full" />

                      </div>

                      {/* SERVICE CONTENT */}
                      <div className="min-w-0 flex-1">

                        <h3 className="text-[13px] font-bold leading-snug text-[#303030] transition-colors duration-300 group-hover:text-[#b38d00]">
                          {service.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-[11px] leading-[1.7] text-[#999999]">
                          {service.description}
                        </p>

                        <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[#303030]">
                          {content.explore}
                          <ChevronRight
                            size={12}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>

                      </div>

                    </Link>

                  </motion.div>
                ))}

              </div>

              {/* SIDEBAR BOTTOM CTA */}
              <div className="relative mt-7 overflow-hidden bg-[#303030] p-6">

                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border-[15px] border-white/[0.05]" />

                <div className="relative z-10">

                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#fcca03]">
                    {content.connect}
                  </span>

                  <h3 className="mt-3 text-[18px] font-extrabold leading-snug text-white">
                    {content.ctaTitle}
                  </h3>

                  <p className="mt-3 text-[11px] leading-[1.8] text-white/60">
                    {content.ctaDescription}
                  </p>

                  <Link
                    href={routes.contact}
                    className="group mt-5 inline-flex items-center gap-2 bg-[#fcca03] px-5 py-3 text-[11px] font-bold text-[#303030] transition-all hover:bg-white"
                  >
                    {content.contact}
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>

                </div>

              </div>

            </motion.div>

          </aside>

        </div>

      </div>
    </section>
  );
}
