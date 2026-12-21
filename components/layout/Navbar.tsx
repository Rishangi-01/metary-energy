
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteData } from "@/data";
import { projectContentData } from "@/data";
const homeHref = projectContentData.uiCopy.routes.home;

const navItems = siteData.nav.links;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(
    null
  );
  const [searchOpen, setSearchOpen] = useState(false);

  // Sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Automatic active section detection
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "section[id], main[id]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu
  const closeMobileMenu = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  // Smooth scroll navigation
  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.replaceState(null, "", href);
      closeMobileMenu();
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed top-0 left-0 z-[100] w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#fcca03]/95 shadow-lg backdrop-blur-xl"
            : "bg-[#fcca03]"
        }`}
      >
        <nav
          aria-label={siteData.nav.ariaLabel}
          className={`mx-auto flex max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12 transition-all duration-300 ${
            isScrolled ? "h-[72px]" : "h-[88px]"
          }`}
        >
          {/* LOGO */}
          <Link
            href={homeHref}
            className="relative z-50 flex shrink-0 items-center"
            aria-label={`${siteData.site.name} ${navItems[0].label}`}
          >
            <Image
              src={siteData.site.logoWhite}
              alt={siteData.site.name}
              width={230}
              height={65}
              priority
              className="h-auto w-[155px] sm:w-[180px] lg:w-[210px] object-contain"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item, index) => {
              const isActive =
                activeSection === item.href.replace("#", "") ||
                item.dropdown.length > 0 && item.dropdown.some(
                  (sub) =>
                    activeSection === sub.href.replace("#", "")
                );

              return (
                <div
                  key={index}
                  className="relative group h-[88px] flex items-center"
                  onMouseEnter={() =>
                    setActiveDropdown(item.label)
                  }
                  onMouseLeave={() =>
                    setActiveDropdown(null)
                  }
                >
                  <Link
                    href={item.href}
                    onClick={(e) =>
                      handleNavigation(e, item.href)
                    }
                    className={`relative flex items-center gap-1.5 py-3 text-[13px] xl:text-[14px] font-extrabold uppercase tracking-wide transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-[#181818] hover:text-white"
                    }`}
                  >
                    {item.label}

                    {item.dropdown.length > 0 && (
                      <ChevronDown
                        size={14}
                        strokeWidth={2.5}
                        className={`transition-transform duration-300 ${
                          activeDropdown === item.label
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    )}

                    <span
                      className={`absolute -bottom-0.5 left-0 h-[2px] bg-white transition-all duration-300 ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>

                  {/* DESKTOP DROPDOWN */}
                  <AnimatePresence>
                    {item.dropdown.length > 0 &&
                      activeDropdown === item.label && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            y: 12,
                            scale: 0.97,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }}
                          exit={{
                            opacity: 0,
                            y: 8,
                            scale: 0.97,
                          }}
                          transition={{ duration: 0.22 }}
                          className="absolute top-[75px] left-0 min-w-[230px] overflow-hidden rounded-xl border border-black/5 bg-white p-2 shadow-2xl"
                        >
                          {item.dropdown.map((sub, index) => (
                            <Link
                              key={index}
                              href={sub.href}
                              onClick={(e) =>
                                handleNavigation(e, sub.href)
                              }
                              className="group/item flex items-center justify-between rounded-lg px-4 py-3 text-[13px] font-semibold text-[#303030] transition-all duration-300 hover:bg-[#fcca03] hover:pl-5"
                            >
                              {sub.name}
                              <ArrowUpRight
                                size={15}
                                className="opacity-0 transition-all group-hover/item:opacity-100"
                              />
                            </Link>
                          ))}
                        </motion.div>
                      )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">

            <Link
              href={siteData.nav.button.href}
              className="group relative flex items-center gap-3 overflow-hidden rounded-md bg-[#303030] px-5 xl:px-7 py-3.5 text-[12px] font-extrabold uppercase tracking-wide text-white transition-all duration-300 hover:bg-white hover:text-black hover:shadow-xl"
            >
              <span className="relative z-10">{siteData.nav.button.label}</span>
              <ArrowUpRight
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:rotate-45"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? siteData.site.mobileMenu.closeLabel : siteData.site.mobileMenu.openLabel}
            aria-expanded={mobileOpen}
            className="relative z-[110] flex h-11 w-11 items-center justify-center rounded-lg bg-[#303030] text-white transition-all duration-300 hover:bg-white hover:text-black lg:hidden"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </nav>

        {/* SEARCH PANEL */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-black/10 bg-[#fcca03]"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                }}
                className="mx-auto flex max-w-4xl items-center gap-3 px-5 py-5"
              >
                <Search size={21} />
                <input
                  type="search"
                  placeholder={siteData.site.searchPlaceholder}
                  className="w-full bg-transparent py-2 text-sm font-medium text-black outline-none placeholder:text-black/60"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#303030] px-5 py-3 text-xs font-bold uppercase text-white hover:bg-white hover:text-black"
                >
                  {siteData.site.searchLabel}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMobileMenu}
                className="fixed inset-0 top-0 z-[-1] bg-black/50 backdrop-blur-sm lg:hidden"
              />

              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute right-0 top-0 z-[105] flex h-dvh w-[85%] max-w-[400px] flex-col overflow-y-auto bg-[#fcca03] px-6 pb-8 pt-28 shadow-2xl lg:hidden"
              >
                <div className="mb-7 flex items-center justify-between border-b border-black/15 pb-4">
                  <span className="text-xs font-extrabold uppercase tracking-[3px] text-[#303030]">
                    {siteData.site.mobileHeaderLabel}
                  </span>
                  <span className="text-xs font-semibold text-black/50">
                    {siteData.site.mobileMenuCounterLabel}
                  </span>
                </div>

                <div className="flex flex-col">
                  {navItems.map((item, index) => (
                    <div
                      key={index}
                      className="border-b border-black/15"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={(e) =>
                            handleNavigation(e, item.href)
                          }
                          className={`flex-1 py-4 text-[15px] font-extrabold uppercase tracking-wide transition-colors ${
                            activeSection ===
                            item.href.replace("#", "")
                              ? "text-white"
                              : "text-[#303030]"
                          }`}
                        >
                          <span className="mr-3 text-[10px] text-black/40">
                            0{index + 1}
                          </span>
                          {item.label}
                        </Link>

                        {item.dropdown.length > 0 && (
                          <button
                            onClick={() =>
                              setActiveDropdown(
                                activeDropdown === item.label
                                  ? null
                                  : item.label
                              )
                            }
                            aria-label={siteData.nav.submenuToggleLabelTemplate.replace("{label}", item.label)}
                            aria-expanded={
                              activeDropdown === item.label
                            }
                            className="p-3 text-[#303030]"
                          >
                            <ChevronDown
                              size={19}
                              className={`transition-transform duration-300 ${
                                activeDropdown === item.label
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence>
                        {item.dropdown.length > 0 &&
                          activeDropdown === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{
                                height: "auto",
                                opacity: 1,
                              }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mb-3 ml-8 flex flex-col gap-1 border-l-2 border-black/20 pl-4">
                                {item.dropdown.map((sub, index) => (
                                  <Link
                                    key={index}
                                    href={sub.href}
                                    onClick={(e) =>
                                      handleNavigation(e, sub.href)
                                    }
                                    className="py-2.5 text-[13px] font-semibold text-[#303030]/75 transition-colors hover:text-white"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-8">
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchOpen(true);
                    }}
                    className="mb-4 flex w-full items-center justify-center gap-3 rounded-lg border border-black/20 py-3.5 text-sm font-bold text-[#303030] transition-colors hover:bg-white"
                  >
                    <Search size={18} />
                    {siteData.site.searchLabel}
                  </button>

                  <Link
                    href={siteData.site.mobileMenu.contactHref}
                    onClick={closeMobileMenu}
                    className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#303030] py-4 text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-white hover:text-black"
                  >
                    {siteData.site.quoteLabel}
                    <ArrowUpRight size={18} />
                  </Link>

                  <p className="mt-6 text-center text-[10px] font-bold uppercase tracking-[2px] text-black/40">
                    {siteData.site.copyright}
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Spacer for fixed navbar */}
      <div className="h-[88px]" />
    </>
  );
}
