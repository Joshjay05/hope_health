
export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  services: string[];
  image?: string;
  gradient: string;
  buttonText: string;
  type?: "consultancy" | "app" | "logistics" | "portal";
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CompanyLogo {
  name: string;
  logo?: string;
}

export interface BadgeProps {
  variant?: "primary" | "secondary" | "success" | "warning" | "info";
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "glass" | "outline" | "gradient";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
}
