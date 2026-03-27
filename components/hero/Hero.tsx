"use client";

import React, { useMemo } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import TypewriterText from "../anime/TypeWriterText";
import {
  AppStoreIcon,
  CalendarIcon,
  GooglePlayIcon,
  LovelyWhiteIcon,
} from "../icon/Icon";

const BG = "linear-gradient(135deg, #345455 0%, #2d4a4b 50%, #26403f 100%)";
const HERO_H = "clamp(560px, 72vh, 740px)";

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 80],
  );
  const fade = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);

  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          staggerChildren: 0.1,
        },
      },
    }),
    [],
  );

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0 },
    }),
    [],
  );

  return (
    // ✅ Added overflow-hidden to prevent horizontal scroll
    <section className="relative overflow-hidden" style={{ background: BG }}>
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-1/4 -right-1/4 h-[80%] w-[80%] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(20,184,166,0.3), transparent 60%)",
              filter: "blur(80px)",
            }}
          />
          <div
            className="absolute -bottom-1/4 -left-1/4 h-[80%] w-[80%] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(16,185,129,0.3), transparent 60%)",
              filter: "blur(80px)",
            }}
          />
        </div>
      )}

      {/* ✅ Added overflow-hidden to container */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-28 pb-16 lg:pt-36 lg:pb-28 overflow-hidden">
        <motion.div
          style={prefersReducedMotion ? {} : { y, opacity: fade }}
          className="grid items-center gap-8 lg:grid-cols-2"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex h-[--hero-h] flex-col justify-center"
            style={{ ["--hero-h" as string]: HERO_H }}
          >
            <motion.h1
              variants={itemVariants}
              className="font-bold leading-[1.35] text-white text-[clamp(2rem,4vw,4rem)] md:text-[clamp(2.2rem,4vw,3.5rem)] lg:text-[clamp(2.6rem,4vw,4rem)] tracking-tight"
            >
              Driving the future of health through sustainable{" "}
              <span className="bg-gradient-to-r from-teal-200 via-emerald-400 to-teal-600 bg-clip-text text-transparent">
                {prefersReducedMotion ? (
                  " solutions"
                ) : (
                  <TypewriterText text=" solutions" />
                )}
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-5xl text-base sm:text-lg md:text-xl text-white/85"
            >
              Hoperays Health Solutions delivers innovative and sustainable
              healthcare for all.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap gap-3 sm:gap-4 md:gap-6"
            >
              <button
                type="button"
                className="flex items-center gap-2 sm:gap-3 rounded-full bg-white px-4 sm:px-5 py-2.5 sm:py-3 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-emerald-500/10">
                  <GooglePlayIcon />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#345455]">
                  Download
                </span>
              </button>

              <button
                type="button"
                className="flex items-center gap-2 sm:gap-3 rounded-full bg-white px-4 sm:px-5 py-2.5 sm:py-3 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-blue-500/10">
                  <AppStoreIcon />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#345455]">
                  Download
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* ✅ Fixed: Removed sm:mx-[12%] which caused overflow on tablets */}
          <div className="relative h-[400px] sm:h-[450px] md:h-[500px] lg:h-[551px] w-full flex items-center justify-center lg:justify-center">
            <div className="relative h-full w-full max-w-[320px] sm:max-w-[360px] md:max-w-[380px] lg:max-w-[414px] max-h-[511px] rounded-[28px] border border-white/30 shadow-2xl">
              <Image
                src="/asset/HHero.jpg"
                width={414}
                height={511}
                alt="Healthcare Professional"
                className="h-full w-full rounded-[28px] object-cover"
                priority
                quality={90}
              />

              {/* ✅ Fixed floating card positioning for tablets */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -left-4 sm:-left-8 md:-left-12 lg:-left-16 top-6 sm:top-8"
              >
                <div className="relative rounded-2xl px-3 sm:px-4 py-4 sm:py-5 bg-white/25 backdrop-blur-md border border-white/40 shadow-lg">
                  <div className="mb-2 flex h-8 w-8 sm:h-10 sm:w-10 mx-auto">
                    <LovelyWhiteIcon />
                  </div>
                  <div className="text-2xl sm:text-3xl md:text-4xl leading-none font-bold text-white">
                    96
                    <span className="align-top text-lg sm:text-xl md:text-2xl">
                      %
                    </span>
                  </div>
                  <div className="mt-1 text-[10px] sm:text-xs font-semibold text-white/95">
                    Client Engagement
                  </div>
                </div>
              </motion.div>

              {/* ✅ Fixed: Constrained right position for tablets */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -right-2 sm:-right-4 md:-right-8 lg:-right-12 bottom-[100px] sm:bottom-[110px]"
              >
                <div className="flex items-center gap-2 sm:gap-3 rounded-full px-3 sm:px-4 md:px-5 py-2 sm:py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg">
                  <div className="grid h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 place-items-center rounded-full bg-white">
                    <CalendarIcon />
                  </div>
                  <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                    500+ Appointments
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 sm:bottom-5"
              >
                <div className="flex items-center justify-between rounded-full px-3 sm:px-4 py-2 sm:py-3 bg-white/25 backdrop-blur-md border border-white/40">
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    500+ Patients
                  </span>
                  <div className="flex -space-x-1.5 sm:-space-x-2">
                    {[
                      "/asset/avatar.png",
                      "/icons/man.png",
                      "/icons/dread.png",
                      "/icons/dread_cap.png",
                    ].map((src, i) => (
                      <div
                        key={src}
                        className="h-6 w-6 sm:h-8 sm:w-8 overflow-hidden rounded-full ring-2 ring-white"
                      >
                        <Image
                          src={src}
                          width={32}
                          height={32}
                          alt={`avatar-${i}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
