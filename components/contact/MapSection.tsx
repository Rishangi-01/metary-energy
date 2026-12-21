"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Navigation,
  ArrowUpRight,
  Clock3,
  Phone,
  Mail,
  MapPinned,
} from "lucide-react";
import { projectContentData } from "@/data";

const mapAddress = projectContentData["contact/MapSection"].mapAddress;
const content = projectContentData.uiCopy.map;

const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  mapAddress,
)}&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  mapAddress,
)}`;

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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function MapSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="location"
      className="relative w-full overflow-hidden w-full border-t-2 border-[#fcca03] bg-white py-8 sm:py-10 lg:py-12"
    >
      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#fcca03]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#fcca03]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* MAP WRAPPER */}

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="group relative overflow-hidden border border-[#eeeeee] bg-[#f5f5f5] shadow-[0_15px_50px_rgba(0,0,0,0.07)]"
        >
          {/* GOOGLE MAP */}

          <div className="relative h-[350px] w-full sm:h-[400px] lg:h-[400px]">
            <iframe
              title={content.iframeTitle}
              src={mapUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "grayscale(0.85) contrast(0.95)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />

            {/* MAP CORNER DECORATIONS */}

            <span className="pointer-events-none absolute left-0 top-0 z-10 h-10 w-10 border-l-[3px] border-t-[3px] border-[#fcca03]" />

            <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-10 w-10 border-b-[3px] border-r-[3px] border-[#fcca03]" />
          </div>

          {/* FLOATING OFFICE CARD */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute bottom-6 left-5 z-20 w-[calc(100%-40px)] max-w-[360px] border-l-[4px] border-[#fcca03] bg-[#303030] p-5 shadow-[0_15px_40px_rgba(0,0,0,0.2)] sm:bottom-10 sm:left-10 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#fcca03] text-[#303030]">
                <MapPinned size={22} />
              </div>

              <div>
                <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#fcca03]">
                  {content.eyebrow}
                </span>

                <h3 className="mt-1 text-[17px] font-extrabold uppercase text-white">
                  {content.officeTitle}
                </h3>
              </div>
            </div>

            <div className="my-5 h-px bg-white/15" />

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-[#fcca03]" />

              <p className="text-[12px] leading-6 text-white/70">
                {mapAddress}
              </p>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn mt-5 inline-flex items-center gap-3 bg-[#fcca03] px-5 py-3 text-[10px] font-extrabold uppercase tracking-[1px] text-[#303030] transition-all duration-300 hover:bg-white"
            >
              {content.directions}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
