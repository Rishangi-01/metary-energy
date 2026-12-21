
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";

import { siteData } from "@/data";

const ITEMS_PER_PAGE = 8;

const teamMembers = siteData.team.members;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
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

export default function OurTeam() {
  const shouldReduceMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    teamMembers.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentMembers = teamMembers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    document.getElementById("team")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="team"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >

      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* TEAM GRID */}

        <motion.div
          key={currentPage}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6"
        >

          {currentMembers.map((member) => (
            <motion.article
              key={member.id}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -8,
                      transition: { duration: 0.35 },
                    }
              }
              className="group relative overflow-hidden border border-[#eeeeee] bg-white shadow-[0_5px_25px_rgba(0,0,0,0.05)] transition-shadow duration-500 hover:shadow-[0_18px_45px_rgba(0,0,0,0.13)]"
            >

              {/* IMAGE CONTAINER */}

              <div className="relative aspect-[0.92/1] overflow-hidden bg-[#eeeeee]">

                <motion.div
                  className="absolute inset-0"
                  whileHover={
                    shouldReduceMotion ? {} : { scale: 1.08 }
                  }
                  transition={{ duration: 0.7 }}
                >
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                </motion.div>

                {/* DARK HOVER OVERLAY */}

                <div className="absolute inset-0 bg-[#000000]/0 transition-all duration-500 group-hover:bg-[#000000]/65" />

                {/* MEMBER NUMBER */}

                <span className="absolute left-4 top-4 z-10 bg-[#fcca03] px-3 py-1.5 text-[10px] font-bold tracking-[1px] text-[#303030]">
                  {member.id}
                </span>

                {/* SOCIAL ICONS */}

                <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 opacity-0 transition-all duration-500 group-hover:opacity-100">

                  <SocialButton
                    href={member.social.linkedin}
                    label={`${member.name} on LinkedIn`}
                    reducedMotion={shouldReduceMotion}
                  >
                    <FaLinkedin size={18} />
                  </SocialButton>

                  <SocialButton
                    href={member.social.instagram}
                    label={`${member.name} on Instagram`}
                    reducedMotion={shouldReduceMotion}
                  >
                    <FaInstagram size={18} />
                  </SocialButton>

                  <SocialButton
                    href={`mailto:${member.social.email}`}
                    label={`Email ${member.name}`}
                    reducedMotion={shouldReduceMotion}
                  >
                    <Mail size={18} />
                  </SocialButton>

                </div>

                {/* BOTTOM IMAGE ACCENT */}

                <span className="absolute bottom-0 left-0 z-10 h-[3px] w-0 bg-[#fcca03] transition-all duration-700 group-hover:w-full" />

              </div>

              {/* MEMBER INFORMATION */}

              <Link
                href="/team/team-details"
                className="relative block px-5 pb-6 pt-6 text-center"
              >

                <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[#fcca03] transition-all duration-500 group-hover:h-8 group-hover:w-8" />

                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[2px] text-[#c49a00]">
                  {member.role}
                </span>

                <h3 className="text-[17px] font-extrabold uppercase tracking-[-0.3px] text-[#303030] transition-colors duration-300 group-hover:text-[#b38d00]">
                  {member.name}
                </h3>

              </Link>

            </motion.article>
          ))}

        </motion.div>

        {/* PAGINATION */}

        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">

            {/* PREVIOUS BUTTON */}

            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-11 w-11 items-center justify-center border border-[#eeeeee] text-[#303030] transition-all duration-300 hover:border-[#fcca03] hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>

            {/* PAGE NUMBERS */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                aria-label={`Go to page ${page}`}
                aria-current={
                  currentPage === page ? "page" : undefined
                }
                className={`flex h-11 min-w-11 items-center justify-center border px-3 text-sm font-bold transition-all duration-300 ${
                  currentPage === page
                    ? "border-[#fcca03] bg-[#fcca03] text-[#303030]"
                    : "border-[#eeeeee] bg-white text-[#303030] hover:border-[#fcca03] hover:bg-[#fcca03]"
                }`}
              >
                {page}
              </button>
            ))}

            {/* NEXT BUTTON */}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-11 w-11 items-center justify-center border border-[#eeeeee] text-[#303030] transition-all duration-300 hover:border-[#fcca03] hover:bg-[#fcca03] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>

          </div>
        )}

        {/* PAGE INFORMATION */}

        {totalPages > 1 && (
          <p className="mt-4 text-center text-xs font-medium tracking-wide text-gray-400">
            Showing {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, teamMembers.length)}
            {" "}of {teamMembers.length} team members
          </p>
        )}

      </div>
    </section>
  );
}

/* SOCIAL BUTTON COMPONENT */

function SocialButton({
  href,
  label,
  children,
  reducedMotion,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  reducedMotion: boolean | null;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={
        reducedMotion ? {} : { y: -5, scale: 1.12 }
      }
      whileTap={{ scale: 0.9 }}
      className="flex h-10 w-10 items-center justify-center bg-[#fcca03] text-[#303030] transition-colors duration-300 hover:bg-white"
    >
      {children}
    </motion.a>
  );
}
