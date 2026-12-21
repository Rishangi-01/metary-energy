
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";
import { siteData } from "@/data";
import { projectContentData } from "@/data";
const teamDetailsHref = projectContentData.uiCopy.routes.teamDetails;

const teamMembers = [...siteData.team.members, ...siteData.team.members];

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
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6"
        >

          {teamMembers.map((member, index) => (
            <motion.article
              key={index}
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

                {/* TEAM IMAGE */}

                <motion.div
                  className="absolute inset-0"
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { scale: 1.08 }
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

              <Link href={teamDetailsHref} className="relative px-5 pb-6 pt-6 text-center">

                {/* TOP CORNER DECORATION */}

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
        reducedMotion
          ? {}
          : { y: -5, scale: 1.12 }
      }
      whileTap={{ scale: 0.9 }}
      className="flex h-10 w-10 items-center justify-center bg-[#fcca03] text-[#303030] transition-colors duration-300 hover:bg-white"
    >
      {children}
    </motion.a>
  );
}
