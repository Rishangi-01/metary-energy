
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Quote,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { projectContentData } from "@/data";

const teamContent = projectContentData["team/TeamDetailSec"];
const socialIcons = { FaFacebook, FaInstagram, FaLinkedin, Mail };
const routes = projectContentData.uiCopy.routes;

export default function TeamDetailSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="team-details"
      className="relative w-full overflow-hidden border-t-2 border-[#0d73fc] bg-white py-8 sm:py-12 lg:py-16"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#0d73fc]/[0.07] blur-[100px]" />

      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#0d73fc]/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* TEAM DETAILS */}

        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-2 lg:gap-16">

          {/* LEFT IMAGE */}

          <motion.div
            initial={
              shouldReduceMotion
                ? {}
                : { opacity: 0, x: -50 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="group relative mx-auto w-full max-w-[480px] lg:mx-0"
          >

            {/* YELLOW BACKGROUND FRAME */}

            <div className="absolute -bottom-3 -right-3 h-full w-full bg-[#0d73fc] transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />

            {/* IMAGE */}

            <div className="relative aspect-[4/4.5] overflow-hidden bg-[#eeeeee]">

              <motion.div
                className="absolute inset-0"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.06 }
                }
                transition={{ duration: 0.7 }}
              >
                <Image
                  src={teamContent.image}
                  alt={teamContent.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
              </motion.div>

              {/* IMAGE OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              {/* IMAGE LABEL */}

              <div className="absolute bottom-5 left-5 z-10">
                <span className="text-[13px] font-bold uppercase tracking-[2px] text-[#fff]">
                  {teamContent.imageLabel}
                </span>
              </div>

              {/* CORNER DECORATIONS */}

              <span className="absolute left-4 top-4 h-9 w-9 border-l-2 border-t-2 border-[#0d73fc]" />

              <span className="absolute bottom-4 right-4 h-9 w-9 border-b-2 border-r-2 border-[#0d73fc]" />

            </div>
          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={
              shouldReduceMotion
                ? {}
                : { opacity: 0, x: 50 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col"
          >

            {/* SMALL LABEL */}

            <span className="mb-3 text-[13px] font-bold uppercase tracking-[3px] text-[#0d73fc]">
              {teamContent.eyebrow}
            </span>

            {/* NAME */}

            <h3 className="text-[27px] font-bold uppercase leading-tight tracking-[-0.5px] text-[#303030] sm:text-[34px] lg:text-[39px]">
              {teamContent.name}
            </h3>

            {/* DESIGNATION */}

            <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1px] text-[#0d73fc]">
              {teamContent.designation}
            </p>

            {/* UNDERLINE */}

            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: 55 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 block h-[3px] bg-[#0d73fc]"
            />

            {/* DESCRIPTION */}

            {teamContent.description.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0
                  ? "mt-7 text-[13px] leading-[2] text-[#777777] sm:text-[17px]"
                  : "mt-4 text-[13px] leading-[2] text-[#777777] sm:text-[17px]"}
              >
                {paragraph}
              </p>
            ))}

            {/* QUOTE */}

            <div className="mt-7 border-l-[3px] border-[#0d73fc] bg-[#fafafa] px-5 py-4">

              <Quote
                size={23}
                className="mb-2 text-[#0d73fc]"
              />

              <p className="text-[13px] italic leading-7 text-[#555555]">
                {teamContent.quote}
              </p>

            </div>

            {/* SOCIAL LINKS */}

            <div className="mt-8 flex flex-wrap items-center gap-3">

              <span className="mr-2 text-[13px] font-bold uppercase tracking-[1.5px] text-[#303030]">
                {teamContent.socialLabel}
              </span>

              {teamContent.socials.map((social, index) => {
                const Icon = socialIcons[social.icon as keyof typeof socialIcons];

                return (
                  <SocialIcon key={index} href={social.href} label={social.label}>
                    <Icon size={17} />
                  </SocialIcon>
                );
              })}

            </div>

            {/* CTA */}

            <div className="mt-9">

              <Link
                href={routes.contact}
                className="group inline-flex items-center gap-3 bg-[#303030] px-7 py-3.5 text-[15px] font-bold uppercase tracking-[0.5px] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0d73fc] hover:text-[#fff]"
              >
                {teamContent.cta}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* SOCIAL ICON COMPONENT */

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -4, scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-10 w-10 items-center justify-center border border-[#e8e8e8] text-[#303030] transition-all duration-300 hover:border-[#0d73fc] hover:bg-[#0d73fc] hover:text-[#fff]"
    >
      {children}
    </motion.a>
  );
}
