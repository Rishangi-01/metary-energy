
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { siteData } from "@/data";

const clients = siteData.site.clientLogos;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function OurClientSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="clients"
      className="relative w-full overflow-hidden border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-[#fcca03]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* CLIENT LOGO GRID */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5"
        >

          {clients.map((client, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -6,
                      scale: 1.02,
                      transition: { duration: 0.3 },
                    }
              }
              className="group relative flex h-[115px] items-center justify-center overflow-hidden border border-[#eeeeee] bg-white px-5 py-6 shadow-[0_4px_20px_rgba(0,0,0,0.025)] transition-all duration-500 hover:border-[#fcca03] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] sm:h-[130px] lg:h-[140px]"
            >

              {/* CORNER DECORATIONS */}

              <span className="absolute left-0 top-0 h-0 w-0 border-l border-t border-[#fcca03] transition-all duration-500 group-hover:h-6 group-hover:w-6" />

              <span className="absolute bottom-0 right-0 h-0 w-0 border-b border-r border-[#fcca03] transition-all duration-500 group-hover:h-6 group-hover:w-6" />

              {/* CLIENT LOGO */}

              <motion.div
                className="relative h-full w-full"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.08 }
                }
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={client.image}
                  alt={`${client.name} logo`}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                  className="object-contain grayscale opacity-60 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                />
              </motion.div>

              {/* BOTTOM ACCENT */}

              <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#fcca03] transition-all duration-500 group-hover:w-1/2" />

            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}
