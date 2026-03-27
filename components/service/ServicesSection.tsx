"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import {
  DateIcon,
  InformationIcon,
  MenuIcon,
  SecurityIcon,
  VectorIcon,
} from "../icon/Icon";
// import { WaitlistModal } from "../ui/modal/Waitlist";

const TEXT_MAIN = "#2f4f4e";

type Variant = "consultancy" | "app" | "logistics" | "portal";

type ServiceItem = {
  id: string;
  variant: Variant;
  bg: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaAction: ButtonAction;
  image?: { src: string; alt: string };
};

function HeaderDot() {
  return <span className="inline-block h-2 w-2 rounded-full bg-teal-900" />;
}

type ButtonAction =
  | { type: "link"; url: string }
  | { type: "email"; address: string; subject?: string }
  | { type: "modal"; modalId: string };

function OutlineButton({
  label,
  action,
}: {
  label: string;
  action: ButtonAction;
}) {
  const handleClick = () => {
    if (action.type === "link") {
      window.open(action.url, "_blank");
    } else if (action.type === "email") {
      const subject = action.subject
        ? `?subject=${encodeURIComponent(action.subject)}`
        : "";
      window.location.href = `mailto:${action.address}${subject}`;
    } else if (action.type === "modal") {
      // Trigger modal - you'll need to implement modal logic
      const event = new CustomEvent("openModal", {
        detail: { modalId: action.modalId },
      });
      window.dispatchEvent(event);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full text-[#2f4f4e] border px-5 py-2.5 text-sm font-semibold transition hover:text-white
       hover:bg-[#2f4f4e] border-[#c9e1dd]"
    >
      {label}
      <ArrowRight size={18} />
    </button>
  );
}

function ServicesHeader() {
  return (
    <>
      <div className="mb-6 flex items-center gap-2">
        <HeaderDot />
        <span className="text-sm font-semibold uppercase tracking-wider text-teal-900">
          Our Services
        </span>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_520px]">
        <h2
          className=" font-bold leading-[1.05] text-[clamp(2.4rem,4vw,4rem)]"
          style={{ color: TEXT_MAIN }}
          data-aos="fade-zoom-in"
          data-aos-easing="ease-in-back"
          data-aos-delay="300"
          data-aos-offset="0"
        >
          Creating Wellness
          <br />
          Together
        </h2>

        <p
          className="text-[17px] leading-relaxed text-gray-600"
          data-aos="flip-left"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="2000"
        >
          Motivated by a commitment to address healthcare disparities, we
          recognized the barriers many communities face in accessing quality
          services. The {"founders'"} firsthand experiences drove them to create
          innovative, community-tailored solutions. We leverage technology and
          foster collaborations with local organizations and governments to
          empower communities and drive sustainable change. At Hoperays, we are
          dedicated to improving healthcare access and outcomes for all. Join us
          in our mission to transform healthcare.
        </p>
      </div>
    </>
  );
}

function PanelConsultancy({ item }: { item: ServiceItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-[28px] ring-1 ring-emerald-100/60"
      style={{ background: item.bg }}
    >
      <div className="grid items-center gap-10 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:p-12">
        <div
          data-aos="fade-up"
          data-aos-offset="200"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="500"
        >
          <h3
            className="mb-8 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold leading-tight"
            style={{ color: TEXT_MAIN }}
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            {item.title}
          </h3>

          <ul className="mb-8 space-y-5">
            {item.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-gray-700">
                <VectorIcon />
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          <OutlineButton label={item.ctaLabel} action={item.ctaAction} />
        </div>

        <div className="mx-auto w-full max-w-[360px]">
          <div className="overflow-hidden rounded-[22px] ring-1 ring-black/5 shadow-md bg-white">
            <Image
              src={item.image?.src || "/asset/flower.png"}
              alt={item.image?.alt || "Consultancy visual"}
              width={720}
              height={880}
              className="h-[440px] w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

type PillColors = {
  from: string;
  to: string;
  ring: string;
  text: string;
};
function GradientPill({
  label,
  icon,
  colors,
}: {
  label: string;
  icon: React.ReactNode;
  colors: PillColors;
}) {
  return (
    <div
      className="inline-flex items-center gap-3 rounded-full px-3 py-1.5 shadow-sm ring-1 border-0"
      style={{
        background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
        borderColor: colors.ring,
        color: colors.text,
      }}
    >
      <div className="relative grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow ring-1 ring-black/5">
        <div className="flex items-center justify-center text-current">
          {icon}
        </div>
      </div>
      <span className="font-semibold text-[14px] tracking-[0.1px]">
        {label}
      </span>
    </div>
  );
}

/* Panel 2: VidaBridge App  */
function PanelApp({ item }: { item: ServiceItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-[28px] ring-1 ring-amber-100/70"
      style={{ background: item.bg }}
    >
      <div className="grid items-center gap-10 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1fr)_1fr] lg:p-12">
        <div className="flex items-start gap-4">
          <div className="relative mx-auto w-[300px] max-w-full">
            <div className="rounded-[28px] p-3">
              <div className="overflow-hidden rounded-[22px]">
                <Image
                  src={item.image?.src || "/asset/VidaApp.png"}
                  alt={item.image?.alt || "App screen"}
                  width={540}
                  height={960}
                  className="h-[500px] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Pills */}
          <div
            className="hidden sm:flex flex-col gap-3 pt-2 mt-6"
            data-aos="fade-up"
            data-aos-duration="3500"
          >
            <GradientPill
              label="UI Friendly"
              icon={<Star className="h-4 w-4 text-violet-600 fill-[#5C068C]" />}
              colors={{
                from: "#EEE7FF",
                to: "#F4E8FF",
                ring: "#ffffff",
                text: "#501073",
              }}
            />
            <GradientPill
              label="Data Privacy"
              icon={<SecurityIcon className="h-4 w-4 text-amber-600" />}
              colors={{
                from: "#FFF3C4",
                to: "#FFE7A3",
                ring: "#ffffff",
                text: "#725410",
              }}
            />
            <GradientPill
              label="Reliable Health Info."
              icon={<InformationIcon className="h-4 w-4 text-emerald-700" />}
              colors={{
                from: "#D1FAE5",
                to: "#00FFD066",
                ring: "#ffffff",
                text: "#065F46",
              }}
            />
            <GradientPill
              label="Self Care tools"
              icon={<MenuIcon className="h-4 w-4 text-rose-600" />}
              colors={{
                from: "#FECACA",
                to: "#FF000066",
                ring: "#ffffff",
                text: "#4A100C",
              }}
            />
            <GradientPill
              label="Real-Time Support"
              icon={
                <span className="text-[10px] font-semibold text-fuchsia-700">
                  <DateIcon />
                </span>
              }
              colors={{
                from: "#F5D0FE",
                to: "#EA00FF66",
                ring: "#ffffff",
                text: "#4F094F",
              }}
            />
          </div>
        </div>

        <div
          className="sm:mx-[16%]"
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
        >
          <h3
            className="mb-6 text-[clamp(2rem,3.4vw,2.8rem)] font-bold leading-tight"
            style={{ color: TEXT_MAIN }}
          >
            {item.title}
          </h3>

          <ul className="mb-8 space-y-5">
            {item.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-gray-700">
                <VectorIcon />
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          <OutlineButton label={item.ctaLabel} action={item.ctaAction} />
        </div>
      </div>
    </motion.div>
  );
}

function PanelLogistics({ item }: { item: ServiceItem }) {
  const isImageBg = /^(\/|https?:)/.test(item.bg);
  const panelStyle = isImageBg
    ? {
        backgroundImage: `url(${item.bg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat" as const,
        backgroundPosition: "center",
      }
    : { backgroundColor: item.bg };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[28px] ring-1 ring-violet-100/60"
      style={panelStyle}
    >
      {isImageBg && (
        <div className="pointer-events-none absolute inset-0 bg-white/0" />
      )}

      <div
        className="relative grid items-center gap-10 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1fr)_56%] lg:p-12"
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
      >
        <div>
          <h3
            className="mb-6 font-serif text-[clamp(2rem,3.4vw,2.8rem)] font-bold leading-tight"
            style={{ color: TEXT_MAIN }}
          >
            {item.title}
          </h3>

          <ul className="mb-8 space-y-5">
            {item.bullets.map((b) => (
              <li key={b} className="flex  items-start gap-4 text-gray-800">
                <VectorIcon />
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          <OutlineButton label={item.ctaLabel} action={item.ctaAction} />
        </div>
      </div>
    </motion.div>
  );
}

function PanelPortal({ item }: { item: ServiceItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[28px] ring-1 ring-rose-100/60"
      style={{ background: item.bg }}
    >
      <div className="relative grid  lg:h-[760px] items-start gap-10 p-6 sm:p-8 md:p-10 lg:grid-cols-[minmax(0,1fr)_1fr] lg:p-12">
        <div className="relative ">
          <div
            className="
              absolute 
              bottom-[-90px] sm:bottom-[-110px] lg:bottom-[-46rem]
              left-[-40px] sm:left-[-56px] lg:left-[-160px]
              w-[min(820px,120%)]
            "
          >
            <div className="hidden lg:flex overflow-hidden rounded-[22px] ring-1 ring-black/10 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.10)]">
              <Image
                src={item.image?.src || "/asset/portal-dashboard.png"}
                alt={item.image?.alt || "Portal dashboard"}
                width={1400}
                height={1200}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>

        <div
          className="relative z-[5]"
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
        >
          <h3
            className="mb-6 font-serif text-[clamp(2rem,3.4vw,2.8rem)] font-bold leading-tight"
            style={{ color: TEXT_MAIN }}
          >
            {item.title}
          </h3>

          <ul className="mb-8 space-y-5">
            {item.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-gray-700">
                <span className="mt-2 inline-block   ">
                  <VectorIcon />
                </span>
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:bg-[#2f4f4e] border-[#C9E1DD] text-[#2f4f4e] hover:text-white"
            // style={{ color: TEXT_MAIN, borderColor: "#C9E1DD" }}
          >
            {item.ctaLabel}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute -top-24 left-0 right-0 h-24 bg-white/25 blur-2xl rounded-t-[28px]" />
    </motion.div>
  );
}
/* Main section */
export default function ServicesSection({ items }: { items?: ServiceItem[] }) {
  const data: ServiceItem[] = items ?? [
    {
      id: "consultancy",
      variant: "consultancy",
      bg: "#EAF7F3",
      title: "Professional Expertise – Consultancy Services",
      description:
        "We provide expert consultancy services to strengthen health systems and improve service delivery. Our focus on healthcare quality and safety includes implementing best practices and tools that safeguard patients and ensure optimal care.",
      bullets: [
        "Health System Strengthening",
        "Innovative Digital Health and ICT Solutions",
        "Healthcare quality and safety",
        "Capacity Building",
        "Health policy development",
        "Monitoring, Evaluation, Accountability, Learning, Research, and Knowledge Management",
      ],
      ctaLabel: "Book our services",
      ctaAction: {
        type: "email",
        address: "info@hoperays.org",
        subject: "Consultancy Service Inquiry",
      },
      image: { src: "/asset/consultancy.png", alt: "Consultancy" },
    },
    {
      id: "app",
      variant: "app",
      bg: "#F8F3E6",
      title: "Vidabridge App",
      description:
        "A mobile digital health application designed to empower users to take charge of their health, access essential services including medications, and connect seamlessly with local healthcare providers for timely and coordinated care.",
      bullets: [
        "Simplified Access to Healthcare Services",
        "Medication Access and Delivery",
        "Self-Care and Health Monitoring Tools",
        "Service Locator for Nearby Clinics",
        "Health Education and Awareness",
        "Linkage to community support",
      ],
      ctaLabel: "Join the waitlist",
      ctaAction: { type: "modal", modalId: "waitlist" },
      image: { src: "/asset/VidaApp.png", alt: "App UI" },
    },
    {
      id: "logistics",
      variant: "logistics",
      bg: "/asset/logistics.png",
      title: "Logistics Services",
      description:
        "We provide efficient and reliable medical logistics services that ensure the continuous availability and timely delivery of essential medicines and health products, strengthening healthcare access and delivery across both remote and urban areas.",
      bullets: [
        "Transport medical supplies and emergency response commodities",
        "Ensure uninterrupted access to essential medicines",
        "Coordinate and track delivery of health products",
        "Guarantee timely distribution to remote and urban areas",
        "Strengthen healthcare delivery through efficient logistics systems",
      ],
      ctaAction: {
        type: "email",
        address: "info@hoperays.org",
        subject: "Logistics Service Request",
      },
      ctaLabel: "Make a request",
    },
    {
      id: "portal",
      variant: "portal",
      bg: "#F8E6EA",
      title: "Self Service Portal",
      description:
        "The portal streamlines clinic and pharmacy operations by integrating client management, medication delivery, and real time communication into a single, data driven system that enhances efficiency, accountability, and quality of care",
      bullets: [
        " Register and manage client information efficiently",
        "Schedule and track appointments and medication refills",
        "Support home medication delivery and tracking",
        "Enable real time communication and data synchronization with the Vidabridge app",
        " Manage pharmacy inventory, medication requests, and rider assignments for deliveries",
        "  Generate reports and insights to improve client engagement, sales performance, and overall service quality",
      ],
      ctaLabel: "Proceed to login/sign-up",
      ctaAction: {
        type: "link",
        url: "https://portal.hoperays.com/login",
      },
      image: { src: "/asset/clinicPortal.png", alt: "Portal dashboard" },
    },
  ];

  return (
    <section
      id="services"
      className="relative bg-white px-4 sm:px-6 lg:px-12 py-16"
    >
      <div className="mx-auto max-w-7xl">
        <ServicesHeader />

        <div className="mt-12 space-y-10 md:space-y-14">
          {data.map((item) => {
            if (item.variant === "consultancy")
              return <PanelConsultancy key={item.id} item={item} />;
            if (item.variant === "app")
              return <PanelApp key={item.id} item={item} />;
            if (item.variant === "logistics")
              return <PanelLogistics key={item.id} item={item} />;
            return <PanelPortal key={item.id} item={item} />;
          })}
        </div>
      </div>

      {/* subtle background tint accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-emerald-100 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-emerald-50 blur-3xl" />
      </div>
    </section>
  );
}
