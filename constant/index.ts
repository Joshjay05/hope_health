// constants/index.ts
import {
  NavItem,
  ServiceItem,
  TestimonialItem,
  FAQItem,
  // CompanyLogo,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About Us", href: "#about-us" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
  { label: "Testimonial", href: "#testimonials" },
  { label: "Newsletter", href: "#newsletter" },
  { label: "FAQ", href: "#faq" },
];


export const CORE_VALUES = [
  {
    icon: "Users",
    title: "Client-Centered",
    description:
      "A world where quality healthcare is accessible to everyone, regardless of location, income, or status.",
  },
  {
    icon: "CheckCircle",
    title: "Accountable (A)",
    description:
      "We are transparent, ethical, and responsible in all our actions.",
  },
  {
    icon: "TrendingUp",
    title: "Responsive",
    description:
      "We adapt to the evolving health needs of our target populations.",
  },
  {
    icon: "Globe",
    title: "Equity",
    description: "We are committed to promoting fairness in healthcare access.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Professional Expertise - Consultancy Services",
    services: [
      "Health System Strengthening",
      "Innovative Digital Health and ICT Solutions",
      "Healthcare quality and safety",
      "Capacity Building",
      "Health policy development",
      "Health policy development/Monitoring, Evaluation, Accountability, Learning, Research, and Knowledge Management",
    ],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=500&fit=crop",
    gradient: "from-teal-50 via-cyan-50 to-teal-50",
    buttonText: "Book our services",
    type: "consultancy",
  },
  {
    title: "Vidabridge App",
    services: [
      "Medication delivery for chronic medical conditions",
      "Enhance Access to essential health products",
      "Healthcare quality and safety",
      "Capacity Building",
      "Health policy development",
      "Health policy development/Monitoring, Evaluation, Accountability, Learning, Research, and Knowledge Management",
    ],
    gradient: "from-white via-gray-50 to-white",
    buttonText: "Join the waitlist",
    type: "app",
  },
  {
    title: "Logistics Services",
    services: [
      "Health System Strengthening",
      "Innovative Digital Health and ICT Solutions",
      "Healthcare quality and safety",
      "Capacity Building",
      "Health policy development",
      "Health policy development/Monitoring, Evaluation, Accountability, Learning, Research, and Knowledge Management",
    ],
    gradient: "from-purple-50 via-violet-50 to-purple-50",
    buttonText: "Make a request",
    type: "logistics",
  },
  {
    title: "Self Service Portal",
    services: [
      "Health System Strengthening",
      "Innovative Digital Health and ICT Solutions",
      "Healthcare quality and safety",
      "Capacity Building",
      "Health policy development",
      "Health policy development/Monitoring, Evaluation, Accountability, Learning, Research, and Knowledge Management",
    ],
    gradient: "from-rose-50 via-pink-50 to-rose-50",
    buttonText: "Book an appointment",
    type: "portal",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "We are a user focused organization and the agile methodology in building solutions that work. We are a user focused organization leveraging design thinking and the agile methodology in building solutions that work, ee more",
    author: "Dele Ijah",
    role: "CEO A and B Entrej",
  },
  {
    quote:
      "We are a user focused organization and the agile methodology in building solutions that work. We are a user focused organization leveraging design thinking and the agile methodology in building solutions that work, ee more",
    author: "Victor Popoola",
    role: "CEO Hoperays",
  },
  {
    quote:
      "We are a user focused organization and the agile methodology in building solutions that work. We are a user focused organization leveraging design thinking and the agile methodology in building solutions that work, ee more",
    author: "Andre Bruce",
    role: "CEO A and B Entreprises",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "How do I find the right tutor for my child?",
    answer:
      "Our portal allows you to search and filter tutors based on subject expertise, experience, and specific needs such as SEN support or career counseling, ensuring a perfect match for your child's requirements.",
  },
  {
    question: "What qualifications do the tutors on the portal have?",
    answer:
      "All tutors listed on our portal are thoroughly vetted and possess relevant qualifications and experience in their respective fields, ensuring high-quality educational support.",
  },
  {
    question: "What qualifications do the tutors on the portal have?",
    answer:
      "You search for a tutor that fits the child's needs and pick the number of sessions you would like to book. You would be charged based on the number of sessions at the price advertised by the tutor.",
  },
];

export const SOCIAL_LINKS = [
  { icon: "Instagram", href: "https://instagram.com" },
  { icon: "Youtube", href: "https://youtube.com" },
  { icon: "Linkedin", href: "https://linkedin.com" },
  { icon: "Music", href: "#" },
  { icon: "MapPin", href: "#" },
  { icon: "Mail", href: "mailto:info@hoperays.com" },
];
