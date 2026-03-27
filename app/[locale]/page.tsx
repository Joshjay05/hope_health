"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Instagram,
  Youtube,
  Users,
  CheckCircle,
  Clock,
  Scale,
  XIcon,
  LinkedinIcon,
  Mail,
} from "lucide-react";

import Navigation from "@/components/Navigation/Navigation";
import HeroSection from "@/components/hero/Hero";
import ServicesSection from "@/components/service/ServicesSection";
import TypewriterText from "@/components/anime/TypeWriterText";
import { AppStoreIcon, GooglePlayIcon } from "@/components/icon/Icon";

const TEXT_MAIN = "#2f4f4e";

const TrustSection = () => {
  const companies = [
    { src: "/icons/Vida.svg", alt: "VidaApp" },
    { src: "/icons/labscope.svg", alt: "Labscope" },
    { src: "/icons/labscope.svg", alt: "Labscope" },
    { src: "/icons/Vida.svg", alt: "VidaApp" },
  ];

  const tripleCompanies = [...companies, ...companies, ...companies];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 mb-12 text-lg"
        >
          Trusted by people using these companies
        </motion.p>

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-16 animate-scroll hover:pause-animation items-center">
            {tripleCompanies.map((company, index) => (
              <div
                key={`${company.alt}-${index}`}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ width: "140px", height: "68px" }}
              >
                <Image
                  src={company.src}
                  alt={company.alt}
                  width={140}
                  height={48}
                  className="max-w-full max-h-full w-auto h-auto object-contain  hover:opacity-100 transition-all duration-300"
                  // grayscale
                  // opacity-60
                  // hover:grayscale-0
                  style={{
                    maxWidth: "140px",
                    maxHeight: "48px",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
const heartbeat = (
  <Image src="/asset/heartbeat.png" width={64} height={64} alt="heartbeat" />
);

function AboutSection() {
  return (
    <div id="about-us" className="bg-white text-[#2f4f4e] overflow-hidden">
      <section className="px-4 sm:px-6 md:px-8 lg:px-12 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 mb-6 sm:mb-8">
            <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />
            <span className="text-base sm:text-lg font-medium uppercase tracking-wider text-teal-900">
              About Us
            </span>
          </div>

          <div className="grid gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-2 items-start">
            <h1
              className="font-bold text-[clamp(1.8rem,4vw,4rem)] leading-[1.25] text-[#2f4f4e]"
              data-aos="fade-up-right"
            >
              Your trusted partner
              <br />
              <span className="flex gap-4 sm:gap-6 lg:gap-8 items-center flex-wrap">
                in healthcare {heartbeat}
              </span>
            </h1>

            <p
              className="text-gray-600 leading-relaxed text-base sm:text-[17px] max-w-prose"
              data-aos="fade-up"
            >
              Hoperays Health Solutions Ltd is a healthcare organization
              dedicated to closing the gaps in access to care, especially in
              underserved communities. We provide sustainable and innovative
              solutions through digital health, technology, medical logistics,
              and consultancy services that promote fair, efficient, and lasting
              improvements in healthcare delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 md:px-8 lg:px-12 pb-8 overflow-hidden">
        <div className="mx-auto max-w-7xl grid gap-8 lg:gap-10 lg:grid-cols-[1.2fr_1.8fr] items-start">
          <div
            className="relative w-full md:w-[calc(100%+2rem)] lg:w-[calc(100%+6rem)] 
              md:-ml-4 lg:-ml-24 
              mt-8 sm:mt-10 lg:mt-3 
              rounded-[28px]"
            data-aos="fade-left"
            data-aos-offset="300"
            data-aos-duration="500"
          >
            <Image
              src="/asset/doctors.jpeg"
              alt="Healthcare team"
              width={1600}
              height={900}
              priority
              className="w-full h-auto object-cover rounded-[20px] sm:rounded-[28px]"
            />
          </div>

          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-[56px_170px_1fr] items-start gap-3 sm:gap-4 lg:gap-6 py-6 sm:py-8 border-t border-gray-200">
              <div
                className="text-sm font-medium text-gray-400"
                data-aos="fade-right"
                data-aos-duration="3000"
              >
                01
              </div>
              <div
                className="text-[15px] font-semibold tracking-wide uppercase text-[#2f4f4e]"
                data-aos="fade-right"
                data-aos-duration="2000"
              >
                Our Vision
              </div>
              <p
                className="text-gray-600 leading-relaxed text-sm sm:text-base"
                data-aos="fade-right"
                data-aos-duration="1000"
              >
                A world where quality healthcare is accessible to everyone,
                regardless of location, income, or status.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[56px_170px_1fr] items-start gap-3 sm:gap-4 lg:gap-6 py-6 sm:py-8 border-t border-gray-200">
              <div
                className="text-sm font-medium text-gray-400"
                data-aos="fade-right"
              >
                02
              </div>
              <div
                className="text-[15px] font-semibold tracking-wide uppercase text-[#2f4f4e]"
                data-aos="fade-right"
              >
                Our Mission
              </div>
              <p
                className="text-gray-600 leading-relaxed text-sm sm:text-base"
                data-aos="fade-right"
              >
                To deliver sustainable, community‑centered healthcare solutions
                that improve access, quality, and equity for underserved
                populations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CoreValues />
    </div>
  );
}
function CoreValues() {
  React.useEffect(() => {
    const updateAosForWidth = () => {
      const small = window.matchMedia("(max-width: 640px)").matches;
      const els = document.querySelectorAll("[data-aos]");
      els.forEach((el) => {
        const name = el.getAttribute("data-aos");
        if (!name) return;

        if (name === "zoom-out-down") {
          el.setAttribute("data-aos", small ? "fade-up" : "zoom-out-down");
        }
      });
    };

    updateAosForWidth();
    window.addEventListener("resize", updateAosForWidth);
    return () => window.removeEventListener("resize", updateAosForWidth);
  }, []);

  return (
    <section className="px-6 sm:px-8 lg:pl-12 py-16 bg-[#fafafa]">
      <div className="max-w-7xl">
        <div className="mb-8 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />
          <span className="text-lg font-medium uppercase tracking-wider text-teal-900">
            Core Values
          </span>
        </div>
        <div className="h-px w-full bg-gray-300 mb-12" />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start mb-5">
          <div className="grid gap-8">
            <div
              className="grid gap-10 sm:grid-cols-2 overflow-hidden"
              data-aos="zoom-out-down"
              data-aos-duration="2500"
            >
              <ValueCard
                icon={<Users className="h-6 w-6 text-teal-900" />}
                title="Client - Centered"
                text="A world where quality healthcare is accessible to everyone, regardless of location, income, or status."
                letterImg="/asset/C.png"
                letterSize={180}
                letterOffset={{ x: -15, y: 0 }}
                letterOpacity={30}
              />
              <ValueCard
                icon={<CheckCircle className="h-6 w-6 text-teal-900" />}
                title="Accountable (A)"
                text="We are transparent, ethical, and responsible in all our actions."
                letterImg="/asset/A.png"
                letterSize={180}
                letterOpacity={30}
                letterOffset={{ x: -15, y: 0 }}
              />
            </div>

            <div className="h-px w-full bg-gray-300 my-2" />

            <div
              className="grid gap-10 sm:grid-cols-2 overflow-hidden"
              data-aos="zoom-out-down"
              data-aos-duration="1800"
            >
              <ValueCard
                icon={<Clock className="h-6 w-6 text-teal-900" />}
                title="Responsive"
                text="We adapt to the evolving health needs of our target populations."
                letterImg="/asset/R.png"
                letterSize={180}
                letterOffset={{ x: -15, y: 0 }}
                letterOpacity={30}
              />
              <ValueCard
                icon={<Scale className="h-6 w-6 text-teal-900" />}
                title="Equity"
                text="We are committed to promoting fairness in healthcare access."
                letterImg="/asset/E.png"
                letterSize={180}
                letterOffset={{ x: -15, y: 0 }}
                letterOpacity={30}
              />
            </div>
          </div>
          {/* <div
            className="relative self-start translate-x-[0px] sm:translate-x-[36px] lg:translate-x-[10px] 
            xl:translate-x-[100px] 
            translate-y-[40px] sm:translate-y-[56px] lg:translate-y-[12px]"
            data-aos="fade-right"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
          >
            <span className="absolute -top-5 -left-5 z-10 grid h-12 w-12 place-items-center rounded-full shadow-lg">
              <Image
                src="/asset/picon_badge.png"
                alt="Badge"
                width={48}
                height={48}
                className="object-contain"
              />
            </span>
            <Image
              src="/asset/sunflower.png"
              alt="Hands holding a flower"
              width={600}
              height={460}
              className="relative z-0 h-[460px] w-full rounded-[28px] object-cover shadow-lg"
            />
            <span className="absolute -bottom-5 -right-0.5 lg:-right-5 z-10 grid h-12 w-12 place-items-center rounded-full shadow-lg">
              <Image
                src="/asset/picon_badge.png"
                alt="Badge"
                width={48}
                height={48}
                className="object-contain"
              />
            </span>
          </div> */}
          <div
            className="relative self-start w-full max-w-[600px] mx-auto px-4 sm:px-8 lg:px-4 xl:px-0
    translate-y-[40px] sm:translate-y-[56px] lg:translate-y-[12px]"
            data-aos="fade-right"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
          >
            <span className="absolute -top-5 -left-5 z-10 grid h-12 w-12 place-items-center rounded-full shadow-lg">
              <Image
                src="/asset/picon_badge.png"
                alt="Badge"
                width={48}
                height={48}
                className="object-contain"
              />
            </span>
            <Image
              src="/asset/sunflower.png"
              alt="Hands holding a flower"
              width={600}
              height={460}
              className="relative z-0 h-auto w-full rounded-[28px] object-cover shadow-lg"
            />
            <span className="absolute -bottom-5 -right-5 z-10 grid h-12 w-12 place-items-center rounded-full shadow-lg">
              <Image
                src="/asset/picon_badge.png"
                alt="Badge"
                width={48}
                height={48}
                className="object-contain"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

type ValueCardProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
  letterImg: StaticImageData | string;
  letterSize?: number;
  letterOffset?: { x?: number; y?: number };
  letterOpacity?: number;
};

function ValueCard({
  icon,
  title,
  text,
  letterImg,
  letterSize = 120,
  letterOffset = { x: -12, y: -8 },
  letterOpacity = 0.08,
}: ValueCardProps) {
  return (
    <div className="relative min-h-[240px] sm:min-h-[280px] flex items-center py-4 sm:py-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-start z-0 overflow-hidden">
        <div
          className="relative"
          style={{
            width: letterSize,
            height: letterSize,
            marginLeft: letterOffset.x ?? 0,
            marginTop: letterOffset.y ?? 0,
            opacity: letterOpacity,
          }}
        >
          <Image
            src={letterImg}
            alt=""
            fill
            className="object-contain select-none"
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col">
        <div className="mb-3 sm:mb-4 flex items-center">
          <div className="grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-full bg-white shadow-sm border border-gray-100">
            {icon}
          </div>
        </div>
        <h4 className="text-xl sm:text-2xl md:text-[28px] lg:text-3xl font-bold text-[#2f4f4e] mb-2 sm:mb-3 leading-tight">
          {title}
        </h4>
        <p className="leading-relaxed text-gray-600 text-sm sm:text-[15px] md:text-base max-w-md">
          {text}
        </p>
      </div>
    </div>
  );
}
export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Through digital health innovation, medical logistics, and community health programs, Hoperays continues to improve access to quality healthcare and deliver reliable, patient centered solutions. Our commitment to excellence and compassion ensures that individuals and communities receive the best possible care. I strongly recommend our services to anyone seeking dependable and impactful healthcare solutions",
      name: "Oluwatobi",
      title: "CEO Hoperays",
      avatar: "/asset/victor.jpeg",
    },
    {
      quote:
        "Through digital health innovation, medical logistics, and community health programs, Hoperays continues to improve access to quality healthcare and deliver reliable, patient centered solutions. Our commitment to excellence and compassion ensures that individuals and communities receive the best possible care. I strongly recommend our services to anyone seeking dependable and impactful healthcare solutions",
      name: "Oluwatobi",
      title: "CEO Hoperays",
      avatar: "/asset/victor.jpeg",
    },
  ];

  const [index, setIndex] = useState(0);
  const left = (index - 1 + testimonials.length) % testimonials.length;
  const right = (index + 1) % testimonials.length;

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length),
    [testimonials.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i + 1) % testimonials.length),
    [testimonials.length],
  );

  const viewportRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDeltaX, setDragDeltaX] = useState(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    setIsDragging(true);
    setDragStartX(e.clientX);
    setDragDeltaX(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;

    const atFirst = index === 0;
    const atLast = index === testimonials.length - 1;
    const damped = (atFirst && dx > 0) || (atLast && dx < 0) ? dx * 0.35 : dx;

    setDragDeltaX(damped);
  };

  const endDrag = () => {
    if (!isDragging) return;
    const width = viewportRef.current?.offsetWidth || 1;
    const threshold = Math.min(80, width * 0.15);

    if (dragDeltaX > threshold) prev();
    else if (dragDeltaX < -threshold) next();

    setIsDragging(false);
    setDragDeltaX(0);
  };

  const dragPct =
    isDragging && viewportRef.current
      ? (dragDeltaX / viewportRef.current.offsetWidth) * 100
      : 0;

  return (
    <section
      id="testimonials"
      className="py-24 px-4 sm:px-6 bg-gradient-to-b from-white to-gray-200/90"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 items-center text-center md:text-left gap-4">
          <h2
            className="text-[clamp(2.5rem,4vw,4rem)] font-bold leading-[1.15]"
            style={{ color: TEXT_MAIN }}
          >
            <TypewriterText
              text="Real Stories, Real Results"
              speed={100}
              pauseDuration={2000}
            />
          </h2>
        </div>

        <div
          ref={viewportRef}
          className="relative min-h-[450px] sm:min-h-[500px] flex items-center justify-center px-4 sm:px-8"
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <motion.div
            key={`left-${left}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.5, scale: 0.85 }}
            transition={{ duration: 0.4 }}
            className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[45%] max-w-[600px] z-0 cursor-pointer"
            onClick={prev}
          >
            <TestimonialCardView t={testimonials[left]} muted />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`center-${index}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative w-full sm:w-[90%] md:w-[80%] lg:w-[45%] max-w-[750px] z-20 cursor-grab active:cursor-grabbing"
              style={{
                transform: `translateX(${dragPct}%)`,
                transitionDuration: isDragging ? "0ms" : undefined,
              }}
            >
              <TestimonialCardView t={testimonials[index]} />
            </motion.div>
          </AnimatePresence>

          {/* Right card (desktop only) */}
          <motion.div
            key={`right-${right}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.5, scale: 0.85 }}
            transition={{ duration: 0.4 }}
            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[45%] max-w-[600px] z-0 cursor-pointer"
            onClick={next}
          >
            <TestimonialCardView t={testimonials[right]} muted />
          </motion.div>
        </div>

        {/* Dots */}
        <div className="mt-8 lg:mt-12 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-3 w-3 rounded-full transition-all ${
                i === index
                  ? "bg-teal-900 scale-110"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCardView({
  t,
  muted = false,
}: {
  t: { quote: string; name: string; title: string; avatar: string };
  muted?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[28px] bg-white p-6 sm:p-8 lg:p-10 ring-1 ring-gray-100 ${
        muted ? "opacity-60 grayscale" : "shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
      }`}
    >
      {/* Large quote mark */}
      <div className="absolute -top-2 left-6 sm:left-8 text-5xl sm:text-6xl lg:text-7xl font-serif text-teal-900/30 leading-none select-none"></div>

      {/* Quote text */}
      <p className="relative z-10 mb-6 sm:mb-8 pt-6 text-base sm:text-lg leading-7 sm:leading-8 text-gray-800">
        {t.quote}
      </p>

      {/* Author info */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full ring-4 ring-teal-500/70 flex-shrink-0">
          <Image src={t.avatar} alt={t.name} fill className="object-cover" />
        </div>
        <div className="min-w-0">
          <h4 className="font-serif text-lg sm:text-xl font-bold text-gray-900 truncate">
            {t.name}
          </h4>
          <p className="text-gray-500 text-xs sm:text-sm truncate">{t.title}</p>
        </div>
      </div>
    </div>
  );
}

type MediumPost = {
  title: string;
  description: string;
  link: string;
  image: string;
  author: string;
  pubDate: string;
};

type MediumRSSItem = {
  title: string;
  description: string;
  content?: string;
  link: string;
  thumbnail?: string;
  author?: string;
  pubDate: string;
};

type MediumRSSResponse = {
  items: MediumRSSItem[];
};

export function NewsletterSection() {
  const [posts, setPosts] = useState<MediumPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMediumPosts = async () => {
      try {
        const response = await fetch(
          "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@hoperays.health",
        );
        const data: MediumRSSResponse = await response.json();

        const extractFirstImage = (html: string | undefined): string | null => {
          if (!html) return null;
          const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/);
          if (imgMatch && imgMatch[1]) {
            const imgUrl = imgMatch[1];
            if (imgUrl.includes("medium.com") && !imgUrl.includes("1*1")) {
              return imgUrl;
            }
          }
          return null;
        };

        const formatted: MediumPost[] = (data.items || [])
          .slice(0, 4)
          .map((item: MediumRSSItem) => {
            const image =
              item.thumbnail ||
              extractFirstImage(item.content) ||
              extractFirstImage(item.description) ||
              "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1600";

            return {
              title: item.title,
              description:
                item.description.replace(/<[^>]+>/g, "").slice(0, 200) + "...",
              link: item.link,
              image: image,
              author: item.author || "Hoperays Health",
              pubDate: new Date(item.pubDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }),
            };
          });

        setPosts(formatted);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Medium posts:", error);
        setLoading(false);
      }
    };

    fetchMediumPosts();
  }, []);

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || posts.length === 0) return;
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % posts.length),
      6000,
    );
    return () => clearInterval(id);
  }, [paused, posts.length]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDeltaX, setDragDeltaX] = useState(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    setIsDragging(true);
    setPaused(true);
    setDragStartX(e.clientX);
    setDragDeltaX(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;

    const atFirst = current === 0;
    const atLast = current === posts.length - 1;
    const damped = (atFirst && dx > 0) || (atLast && dx < 0) ? dx * 0.35 : dx;

    setDragDeltaX(damped);
  };

  const endDrag = () => {
    if (!isDragging) return;
    const width = viewportRef.current?.offsetWidth || 1;
    const threshold = Math.min(80, width * 0.15);

    if (dragDeltaX > threshold && current > 0) {
      setCurrent((c) => c - 1);
    } else if (dragDeltaX < -threshold && current < posts.length - 1) {
      setCurrent((c) => c + 1);
    }

    setIsDragging(false);
    setDragDeltaX(0);
    setPaused(false);
  };

  const onPointerUp = () => endDrag();
  const onPointerCancel = () => endDrag();

  const dragPct =
    isDragging && viewportRef.current
      ? (dragDeltaX / viewportRef.current.offsetWidth) * 100
      : 0;

  if (loading) {
    return (
      <section id="newsletter" className="py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />
            <span className="text-sm font-medium uppercase tracking-wider text-teal-900">
              Newsletter
            </span>
          </div>
          <h2
            className="mb-8 font-serif text-[clamp(2.6rem,6vw,4.6rem)] font-bold leading-[1.05]"
            style={{ color: TEXT_MAIN }}
          >
            Stay Informed. Stay Inspired
          </h2>
          <div className="h-[560px] bg-gray-100 rounded-[28px] animate-pulse flex items-center justify-center">
            <p className="text-gray-400">Loading articles...</p>
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (posts.length === 0) {
    return (
      <section id="newsletter" className="py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />
            <span className="text-sm font-medium uppercase tracking-wider text-teal-900">
              Newsletter
            </span>
          </div>
          <h2
            className="mb-8 font-serif text-[clamp(2.6rem,6vw,4.6rem)] font-bold leading-[1.05]"
            style={{ color: TEXT_MAIN }}
          >
            Stay Informed. Stay Inspired
          </h2>
          <div className="h-[560px] bg-gray-100 rounded-[28px] flex items-center justify-center">
            <p className="text-gray-500">
              No articles available at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Main section with swipe
  return (
    <section id="newsletter" className="py-24 px-4 sm:px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />
          <span className="text-sm font-medium uppercase tracking-wider text-teal-900">
            Newsletter
          </span>
        </div>

        <h2
          className="mb-12 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-tight"
          style={{ color: TEXT_MAIN }}
        >
          <TypewriterText text={" Stay Informed. Stay Inspired"} />
        </h2>

        <div
          ref={viewportRef}
          className="relative overflow-hidden rounded-[28px] select-none"
          style={{ touchAction: "pan-y" }} // allow vertical scroll; we handle horizontal
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out cursor-grab active:cursor-grabbing"
            style={{
              transform: `translateX(${-(current * 100) + dragPct}%)`,
              transitionDuration: isDragging ? "0ms" : undefined,
            }}
          >
            {posts.map((post, i) => (
              <div key={i} className="min-w-full">
                <div className="relative h-[500px] sm:h-[560px] w-full overflow-hidden rounded-[28px]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority={i === 0}
                    draggable={false}
                    unoptimized
                  />

                  <div className="absolute bottom-0 left-0 right-0 rounded-b-[28px] bg-white/20 backdrop-blur-xl ring-1 ring-white/30 p-4 sm:p-8">
                    <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto] sm:items-center text-teal-900">
                      <div className="text-gray-900">
                        <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed line-clamp-2 mb-3 sm:mb-4">
                          {post.description}
                        </p>
                        <div className="flex items-center gap-3 text-xs sm:text-sm">
                          <span className="font-medium">{post.author}</span>
                          <span>•</span>
                          <span>{post.pubDate}</span>
                        </div>
                      </div>

                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Read article"
                        className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full ring-1 
                          bg-teal-950 ring-teal-900 hover:bg-white/50 transition group
                          self-end sm:self-auto"
                      >
                        <ArrowUpRight className="text-white w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {posts.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === current
                    ? "w-2 h-2 bg-teal-900"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function FAQSection() {
  const faqs = [
    {
      q: "What is Hoperay Health Solutions?",
      a: "Hoperay Health Solutions Ltd is a healthcare organization dedicated to bridging gaps in healthcare access. We provide innovative solutions through digital health, medical logistics, technology, and consultancy services to improve healthcare delivery in underserved communities.",
    },
    {
      q: "Are you a non-governmental organization (NGO) or a business?",
      a: "We are a private healthcare solutions company that operates with a strong social impact focus. While we offer professional services, our primary mission is to improve health outcomes and make quality care accessible to all.",
    },
    {
      q: "Do you focus only on health?",
      a: "While our core focus is healthcare, we integrate technology and offer ICT solutions in other areas, offer medicine logistics, and consultancy to strengthen health systems and service delivery. This holistic approach ensures sustainable impact across communities.",
    },
    {
      q: "Where do you operate?",
      a: "Hoperay Health Solutions currently operates in Uganda and  Nigeria with plans to expand to other regions.",
    },
    {
      q: "How can I partner or support Hoperay?",
      a: "You can partner with us through donations, corporate collaborations, or volunteering. Every contribution helps us bring quality healthcare closer to those who need it most.",
    },
    {
      q: "What services do you provide?",
      a: "Our services include digital health solutions, medical logistics, healthcare consultancy, quality improvement programs, capacity building, policy development, and monitoring, evaluation, accountability, and learning initiatives.",
    },
    {
      q: "How do I access your digital health platforms?",
      a: "Our digital health apps, such as Vida Bridge and the Delivery App, are designed to empower communities and improve access to medicines and healthcare services. Details for downloading and registration are available in our Resources section.",
    },
    {
      q: "Can Hoperay help in health emergencies?",
      a: "Yes. We specialize in medical logistics and emergency response, ensuring essential medicines and health supplies reach affected communities efficiently.",
    },
  ];

  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />
          <span className="text-sm font-medium uppercase tracking-wider text-teal-900">
            Frequently Asked Questions
          </span>
        </div>
        <h2
          className="mb-12 font-serif text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-tight"
          style={{ color: TEXT_MAIN }}
        >
          Got Questions? We have got answers
        </h2>

        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="border border-gray-200 rounded-2xl overflow-hidden bg-white"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left hover:bg-gray-50 transition"
                >
                  <span className="text-xl font-medium text-gray-900 pr-8">
                    {item.q}
                  </span>
                  <span className="flex-shrink-0 text-2xl text-gray-400">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FooterCTA() {
  return (
    <section
      className="relative overflow-hidden px-6 py-20"
      style={{ background: "#2f4f4e" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row gap-8 items-start lg:items-center justify-between mb-16">
          <h3 className=" text-white text-[clamp(2.5rem,4vw,4rem)] font-bold leading-tight max-w-4xl">
            Ready to Transform your healthcare experience?
          </h3>

          <div className="flex items-center gap-8 md:gap4">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-white p-2 shadow-lg hover:shadow-xl transition"
            >
              <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-emerald-500/10">
                <GooglePlayIcon />
              </span>
              <span className="text-[#2f4f4e] text-xs font-medium">
                Download
                {/* <span className="font-bold">Playstore</span> */}
              </span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-white p-2 shadow-lg hover:shadow-xl transition"
            >
              <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-blue-500/10">
                <AppStoreIcon />
              </span>
              <span className="text-[#2f4f4e] text-xs font-medium">
                Download
                {/* <span className="font-bold">Appstore</span> */}
              </span>
            </a>
          </div>
        </div>

        {/* Footer bar */}
        <div
          id="contact"
          className="border-t border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-white/90 text-sm">© 2025 Copyright Reserved.</p>
          <div className="flex items-center gap-6 text-white/85">
            <a
              href="https://www.instagram.com/hoperays_health"
              className="hover:text-white transition"
              aria-label="Instagram"
              target="blank"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/@hoperays_health"
              className="hover:text-white transition"
              aria-label="YouTube"
              target="blank"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/company/hoperays-health-solutions"
              className="hover:text-white transition"
              aria-label="TikTok"
              target="blank"
            >
              <LinkedinIcon />
            </a>
            <a
              href="mailto:info@hoperays.com"
              className="hover:text-white transition"
              aria-label="TikTok"
              target="blank"
            >
              <Mail />
            </a>

            <a
              target="blank"
              href="https://x.com/hoperays_health"
              className="hover:text-white transition"
              aria-label="Location"
            >
              <XIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white antialiased">
      <Navigation />
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <NewsletterSection />
      <FAQSection />
      <FooterCTA />
    </main>
  );
}
