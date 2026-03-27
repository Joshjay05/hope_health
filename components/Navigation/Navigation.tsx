

"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Menu, X, ChevronDown } from "lucide-react";
import { NAV_ITEMS } from "@/constant";
import GlassButton from "../ui/Button/Button";
import Image from "next/image";

// Country data mapping
const COUNTRY_DATA: Record<
  string,
  { name: string; flag: string; code: string }
> = {
  NG: { name: "Nigeria", flag: "🇳🇬", code: "NG" },
  US: { name: "United States", flag: "🇺🇸", code: "US" },
  GB: { name: "United Kingdom", flag: "🇬🇧", code: "GB" },
  CA: { name: "Canada", flag: "🇨🇦", code: "CA" },
  AU: { name: "Australia", flag: "🇦🇺", code: "AU" },
  DE: { name: "Germany", flag: "🇩🇪", code: "DE" },
  FR: { name: "France", flag: "🇫🇷", code: "FR" },
  IN: { name: "India", flag: "🇮🇳", code: "IN" },
  BR: { name: "Brazil", flag: "🇧🇷", code: "BR" },
  ZA: { name: "South Africa", flag: "🇿🇦", code: "ZA" },
  KE: { name: "Kenya", flag: "🇰🇪", code: "KE" },
  GH: { name: "Ghana", flag: "🇬🇭", code: "GH" },
  // Add more countries as needed
};

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  onOpenWaitlist: () => void;
  countryCode: string;
};

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onOpenWaitlist,
  countryCode,
}) => {
  const country = COUNTRY_DATA[countryCode] || COUNTRY_DATA.NG;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl rounded-t-3xl z-50 lg:hidden max-h-[85vh] flex flex-col border-t-4 border-teal-500 shadow-2xl"
          >
            <div className="flex justify-center pt-4 pb-2">
              <motion.div
                className="w-12 h-1.5 bg-gray-300 rounded-full"
                whileHover={{ width: 64 }}
                transition={{ duration: 0.2 }}
              />
            </div>

            <div className="overflow-y-auto flex-1 px-6 pb-8">
              <div className="flex items-center justify-between mb-6 pt-2">
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Image
                      src="/asset/logo.png"
                      alt="Hoperay logo"
                      width={100}
                      height={100}
                    />
                  </motion.div>
                  <span className="text-[#134e4a] font-bold text-xl">
                    Hoperay
                  </span>
                </div>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-500 hover:text-gray-700 p-2"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <nav className="space-y-2 mb-6">
                {NAV_ITEMS.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{
                      x: 5,
                      backgroundColor: "rgba(13, 148, 136, 0.1)",
                    }}
                    className="block px-4 py-3.5 text-[#134e4a] rounded-xl font-medium transition-all"
                    onClick={onClose}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 pb-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-full border border-teal-200"
                >
                  <span className="text-2xl">{country.flag}</span>
                  <span className="text-[#134e4a] font-semibold">
                    {country.code}
                  </span>
                </motion.div>

                <GlassButton
                  variant="primary"
                  fullWidth
                  onClick={onOpenWaitlist}
                >
                  Join the waitlist
                </GlassButton>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [countryCode, setCountryCode] = useState("NG");
  const [isLoadingCountry, setIsLoadingCountry] = useState(true);

  // Detect user's country
  useEffect(() => {
    const detectCountry = async () => {
      try {
        // Try using ipapi.co for geolocation
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();

        if (data.country_code && COUNTRY_DATA[data.country_code]) {
          setCountryCode(data.country_code);
        }
      } catch (error) {
        console.log("Using default country");
        // Keep default NG
      } finally {
        setIsLoadingCountry(false);
      }
    };

    detectCountry();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openWaitlist = useCallback(() => {
    const fire = () =>
      window.dispatchEvent(
        new CustomEvent("openModal", { detail: { modalId: "waitlist" } })
      );

    if (isOpen) {
      setIsOpen(false);
      setTimeout(fire, 280);
    } else {
      fire();
    }
  }, [isOpen]);

  const glassStyle: React.CSSProperties = {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: `
      0 8px 32px rgba(0, 0, 0, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.15)
    `,
  };

  const navItemHoverClass = scrolled
    ? "hover:bg-teal-800/60"
    : "hover:bg-white/10";

  const langContainerClass = `
    flex items-center gap-2 px-4 py-2.5 rounded-full cursor-pointer group
    border transition-all duration-300
    ${
      scrolled
        ? "bg-teal-900/60 text-white border-teal-800/60 shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:bg-teal-800/60"
        : "text-white border-white/20"
    }
  `;
  const langStyle = scrolled ? undefined : glassStyle;

  const country = COUNTRY_DATA[countryCode] || COUNTRY_DATA.NG;

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed w-full top-0 z-50 transition-all duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-lg cursor-pointer"
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow: `
                  0 8px 32px rgba(0, 0, 0, 0.1),
                  inset 0 1px 0 rgba(255, 255, 255, 1)
                `,
              }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-8 h-8 bg-[#14b8a6] rounded-full flex items-center justify-center relative overflow-hidden"
              >
                <motion.div
                  animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-teal-300 rounded-full"
                />
                <Image
                  src={"/asset/logo.png"}
                  alt="Hoperay logo"
                  width={100}
                  height={100}
                />
              </motion.div>
              <span className="text-[#345455] font-bold text-lg tracking-tight">
                Hoperays
              </span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.01 }}
              className={`hidden lg:flex items-center gap-1 px-4 py-2.5 rounded-full ${
                scrolled
                  ? "bg-teal-900/60 border border-teal-800/60 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
                  : ""
              }`}
              style={scrolled ? undefined : glassStyle}
            >
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className={`text-white/90 transition-all text-sm font-medium px-4 py-1.5 rounded-full relative group ${navItemHoverClass}`}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>

            <div className="hidden lg:flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={langContainerClass}
                style={langStyle}
              >
                {isLoadingCountry ? (
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors ${
                      scrolled ? "bg-white/20" : "bg-white/90"
                    }`}
                  >
                    <Globe
                      size={14}
                      className={scrolled ? "text-white" : "text-[#01302a]"}
                    />
                  </div>
                ) : (
                  <span className="text-xl">{country.flag}</span>
                )}

                <span className="text-white text-sm font-semibold">
                  {country.code}
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-colors ${
                    scrolled ? "text-white/90" : "text-white/70"
                  } group-hover:text-white`}
                />
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openWaitlist}
                className="px-5 py-2.5 rounded-full text-[#345455] font-semibold text-sm relative overflow-hidden group"
                style={{
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: `
                    0 8px 32px rgba(20, 184, 166, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 1),
                    0 0 20px rgba(20, 184, 166, 0.1)
                  `,
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
                <span className="relative z-10">Join the waitlist</span>
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-2.5 rounded-full"
              onClick={() => setIsOpen(true)}
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: `
                  0 4px 16px rgba(0, 0, 0, 0.1),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `,
              }}
            >
              <Menu size={20} className="text-white" />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onOpenWaitlist={openWaitlist}
        countryCode={countryCode}
      />
    </>
  );
};

export default Navigation;
