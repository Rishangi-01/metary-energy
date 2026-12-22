"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowUpRight, Heart } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import Image from "next/image";
import { siteData } from "@/data";
import { projectContentData } from "@/data";
const homeHref = projectContentData.uiCopy.routes.home;

const iconByName = {
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
};
const socialLinks = siteData.site.socials.map((social) => ({
  ...social,
  icon: iconByName[social.icon as keyof typeof iconByName],
}));
const footerColumns = siteData.footer.columns;
const contactDetails = siteData.footer.contactDetails;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative isolate overflow-hidden bg-[#000000] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.13] bg-[radial-gradient(circle_at_15%_20%,#777_0px,transparent_2px),radial-gradient(circle_at_38%_65%,#777_0px,transparent_2px),radial-gradient(circle_at_72%_18%,#777_0px,transparent_2px),radial-gradient(circle_at_90%_75%,#777_0px,transparent_2px)] bg-[length:350px_250px]" />

        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(28deg,transparent_49.7%,#777_50%,transparent_50.3%),linear-gradient(145deg,transparent_49.7%,#777_50%,transparent_50.3%),linear-gradient(80deg,transparent_49.7%,#777_50%,transparent_50.3%)]" />

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#0d73fc]/[0.025] blur-[120px]" />

        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#0d73fc]/[0.025] blur-[130px]" />
      </div>

      <div className="mx-auto max-w-[1600px] pb-8 pt-16 sm:pt-20 px-5 sm:px-8 lg:px-12 lg:pt-[65px]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_1fr_1.1fr] lg:gap-10 xl:gap-14"
        >
          <motion.div variants={itemVariants}>
            <Link
              href={homeHref}
              className="relative z-50 flex shrink-0 items-center"
              aria-label={`${siteData.site.name} ${siteData.nav.links[0].label}`}
            >
              <Image
                src={siteData.site.logo}
                alt={siteData.site.name}
                width={230}
                height={65}
                priority
                className="h-auto w-[155px] sm:w-[180px] lg:w-[210px] object-contain"
              />
            </Link>

            <p className="mt-6 max-w-[290px] text-[14px] leading-[1.75] text-white/55">
              {siteData.footer.about}
            </p>

            <div className="mt-7 flex items-center gap-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : { y: -5, scale: 1.15, color: "#0d73fc" }
                    }
                    whileTap={{ scale: 0.9 }}
                    className="text-[17px] text-white transition-colors duration-300 hover:text-[#0d73fc]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0d73fc]/30 bg-[#0d73fc]/10 text-[#0d73fc] transition-all duration-300 group-hover:bg-[#0d73fc] group-hover:text-black">
                      <Icon />
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-7 text-[18px] font-bold uppercase text-white">
              {footerColumns[0].title}
            </h3>

            <ul className="flex flex-col gap-[19px]">
              {footerColumns[0].links.slice(0, 4).map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="group flex w-fit items-center gap-2 text-[14px] text-white/55 transition-all duration-300 hover:translate-x-1 hover:text-[#0d73fc]"
                  >
                    <span>{service.label}</span>

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-7 text-[18px] font-bold uppercase text-white">
              {footerColumns[1].title}
            </h3>

            <ul className="flex flex-col gap-[19px]">
              {footerColumns[1].links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-[14px] text-white/55 transition-all duration-300 hover:translate-x-1 hover:text-[#0d73fc]"
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-7 text-[18px] font-bold uppercase text-white">
              {siteData.footer.contactTitle}
            </h3>

            <div className="flex flex-col gap-[18px]">
              <a
                href={contactDetails[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0d73fc]/30 bg-[#0d73fc]/10 text-[#0d73fc] hover:text-[#fff] transition-all duration-300 group-hover:bg-[#0d73fc] group-hover:text-black">
                  <MapPin
                    size={19}
                    strokeWidth={2.8}
                    className="mt-[2px] shrink-0 text-[#0d73fc] group-hover:text-[#fff] transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </div>

                <span className="text-[14px] leading-[1.7] text-white/55 transition-colors duration-300 group-hover:text-white">
                  {contactDetails[0].value}
                </span>
              </a>

              <a
                href={contactDetails[1].href}
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0d73fc]/30 bg-[#0d73fc]/10 text-[#0d73fc] transition-all duration-300 group-hover:bg-[#0d73fc] group-hover:text-black">
                  <Phone
                    size={18}
                    strokeWidth={2.8}
                    className="mt-[2px] shrink-0 text-[#0d73fc] group-hover:text-[#fff] transition-transform duration-300 group-hover:rotate-12"
                  />
                </div>

                <span className="text-[14px] leading-[1.8] text-white/55 transition-colors duration-300 group-hover:text-white">
                  {contactDetails[1].value.split("\n").map((phone, index) => (
                    <span key={index}>
                      {phone}
                      {index === 0 && <br />}
                    </span>
                  ))}
                </span>
              </a>

              <a
                href={contactDetails[2].href}
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0d73fc]/30 bg-[#0d73fc]/10 text-[#0d73fc] transition-all duration-300 group-hover:bg-[#0d73fc] group-hover:text-black">
                  <Mail
                    size={18}
                    strokeWidth={2.8}
                    className="mt-[3px] shrink-0 text-[#0d73fc] group-hover:text-[#fff] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <span className="text-[14px] leading-[1.8] text-white/55 transition-colors duration-300 group-hover:text-white">
                  {contactDetails[2].value.split("\n").map((email, index) => (
                    <span key={index}>
                      {email}
                      {index === 0 && <br />}
                    </span>
                  ))}
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className="my-12 h-px w-full bg-white/20 sm:my-14" />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:gap-4"
        >
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p className="text-[13px] text-white/50">
              {siteData.footer.copyright}
            </p>

            <span className="inline-flex items-center gap-1 text-[13px] text-white/85">
              <Heart
                size={15}
                fill="#0d73fc"
                stroke="#0d73fc"
                className="animate-pulse"
              />
              <a
                href={siteData.footer.designedByLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white"
              >
                {siteData.footer.designedBy}
              </a>
            </span>
          </div>

          <nav className="flex items-center gap-3 text-[13px] text-white/50">
            <a
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <span className="text-white/20">|</span>

            <a
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </a>

            <span className="text-white/20">|</span>

            <a
              href="/disclaimers"
              className="transition-colors hover:text-white"
            >
              Disclaimers
            </a>
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}
