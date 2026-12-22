
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Building2,
  MessageSquare,
  Zap,
  Clock3,
  ShieldCheck,
  Headphones,
} from "lucide-react";

import { projectContentData } from "@/data";

const services = projectContentData["get-a-quote/GetQuoteSection"].services;

const benefits = projectContentData["get-a-quote/GetQuoteSection"].benefits;
const benefitIcons = { Clock3, ShieldCheck, Headphones };
const content = projectContentData.uiCopy.quote;

const inputClass =
  "w-full bg-white/[0.04] border border-white/15 px-4 py-4 text-sm text-white placeholder:text-white/35 outline-none transition-all duration-300 focus:border-[#0d73fc] focus:bg-white/[0.07]";

export default function GetQuoteSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your API endpoint here.
    console.log("Quote Request:", formData);

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
  };

  return (
    <section
      id="get-quote"
      className="relative overflow-hidden bg-[#FFF] py-8 sm:py-12 lg:py-16 w-full"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#0d73fc]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#0d73fc]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-28"
          >
            <span className="mb-6 inline-flex items-center gap-2 border border-[#0d73fc]/30 bg-[#0d73fc]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0d73fc]">
              <Zap size={15} />
              {content.eyebrow}
            </span>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.15] text-[#000] sm:text-5xl lg:text-6xl">
              {content.titleStart}
              <span className="mt-2 block text-[#0d73fc]">
                {content.titleEnd}
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#000]/45">
              {content.description}
            </p>

            {/* Benefits */}
            <div className="mt-12 space-y-7">
              {benefits.map((item, index) => {
                const Icon = benefitIcons[item.icon as keyof typeof benefitIcons];

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12, duration: 0.5 }}
                    className="group flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#0d73fc]/30 bg-[#0d73fc]/10 text-[#0d73fc] transition-all duration-300 group-hover:bg-[#0d73fc] group-hover:text-black">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#000]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#000]/45">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom note */}
            <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0d73fc] text-[#fff]">
                <MessageSquare size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#000]">
                  {content.assistanceTitle}
                </p>
                <p className="mt-1 text-xs text-[#000]/45">
                  {content.assistanceDescription}
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="border border-white/10 bg-[#1b1b1b] p-5 shadow-2xl shadow-black/30 sm:p-8 lg:p-10"
          >
            <div className="mb-9 flex items-center justify-between gap-4 border-b border-white/10 pb-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0d73fc]">
                  {content.inquiryEyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {content.requestTitle}
                </h3>
                <p className="mt-2 text-sm text-white/45">
                  {content.formIntro}
                </p>
              </div>

              <div className="hidden h-14 w-14 items-center justify-center border border-[#0d73fc]/30 bg-[#0d73fc]/10 text-[#0d73fc] sm:flex">
                <Zap size={27} />
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[350px] flex-col items-center justify-center text-center"
              >
                <CheckCircle2 size={55} className="text-[#0d73fc]" />
                <h3 className="mt-5 text-2xl font-bold text-white">
                  {content.thankYou}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/50">
                  {content.submittedDescription}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 border border-[#0d73fc] px-6 py-3 text-sm font-semibold text-[#0d73fc] transition hover:bg-[#0d73fc] hover:text-black"
                >
                  {content.submitAnother}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Name */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      {content.fullName} <span className="text-[#0d73fc]">*</span>
                    </label>
                    <div className="relative">
                      <User
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0d73fc]"
                      />
                      <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={projectContentData.uiCopy.placeholders.quoteName}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      {content.emailAddress} <span className="text-[#0d73fc]">*</span>
                    </label>
                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0d73fc]"
                      />
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={projectContentData.uiCopy.placeholders.quoteEmail}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      {content.phoneNumber} <span className="text-[#0d73fc]">*</span>
                    </label>
                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0d73fc]"
                      />
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={projectContentData.uiCopy.placeholders.quotePhone}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                      {content.companyName}
                    </label>
                    <div className="relative">
                      <Building2
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0d73fc]"
                      />
                      <input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={projectContentData.uiCopy.placeholders.quoteCompany}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                    {content.serviceRequired} <span className="text-[#0d73fc]">*</span>
                  </label>
                  <select
                    required
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" className="bg-[#1b1b1b]">
                      {content.selectService}
                    </option>
                    {services.map((service, index) => (
                      <option
                        key={index}
                        value={service}
                        className="bg-[#1b1b1b]"
                      >
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-white/70">
                    {content.projectDetails}{" "}
                    <span className="text-[#0d73fc]">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={projectContentData.uiCopy.placeholders.quoteMessage}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 bg-[#0d73fc] px-7 py-4 text-sm font-bold uppercase tracking-wider hover:text-black text-white transition-all duration-300 hover:bg-white"
                >
                  {content.requestButton}
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
