"use client";
import React from "react";
import Image, { type StaticImageData } from "next/image";
// import Logo from "@/public/coloredLogo.svg";
import appstore from "@/public/icons/appstore.svg";
import googleplay from "@/public/icons/playstore.svg";
import lovely from "@/public/icons/lovely.svg";
import date from "@/public/icons/date.svg";
import lovely_white from "@/public/icons/lovely_white.svg";
import calendar from "@/public/icons/calendar.svg";
import security from "@/public/icons/security.svg";
import bullet from "@/public/icons/bullet.svg";
import star from "@/public/icons/star.svg";
import information from "@/public/icons/information.svg";
import labscope from "@/public/icons/labscope.svg";
import vidaApp from "@/public/icons/Vida.svg";
import Hippa from "@/public/icons/hippa.svg";
import menu from "@/public/icons/menu.svg";
interface IconProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";
  title?: string;
  className?: string;
  onClick?: () => void;
  color?: string;
  animate?: "spin" | "pulse" | "bounce" | "ping" | "bounce-slow" | "spin-slow";
  inline?: boolean;
  style?: React.CSSProperties;
}

const sizeDefaults = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
  xxl: 100,
  xxxl: 140,
} as const;

const animationTypes = {
  spin: "animate-spin",
  pulse: "animate-pulse",
  bounce: "animate-bounce",
  ping: "animate-ping",
  "bounce-slow": "animate-bounce [animation-duration:2s]",
  "spin-slow": "animate-spin [animation-duration:3s]",
} as const;

const isReactComponent = (
  v: unknown
): v is React.ComponentType<React.SVGProps<SVGSVGElement>> =>
  typeof v === "function";

const isStaticImageData = (v: unknown): v is StaticImageData =>
  typeof v === "object" && v !== null && "src" in (v as StaticImageData);

type IconSource =
  | React.ComponentType<React.SVGProps<SVGSVGElement>>
  | StaticImageData
  | string;

const createIcon = (SvgComponent: IconSource) => {
  const IconComponent: React.FC<IconProps> = ({
    size = "md",
    title,
    className = "",
    onClick,
    color,
    animate,
    inline = false,
    style,
    ...props
  }) => {
    const sizeValue = sizeDefaults[size];
    const finalClassName = [
      className,
      animate && animationTypes[animate],
      onClick && "cursor-pointer hover:opacity-80 transition-opacity",
      inline && "inline-block align-middle",
      "flex-shrink-0",
    ]
      .filter(Boolean)
      .join(" ");

    const defaultStyle: React.CSSProperties = {
      width: sizeValue,
      height: sizeValue,
      display: inline ? "inline-flex" : "flex",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: 0,
    };

    const finalStyle = { ...defaultStyle, ...style };

    if (SvgComponent === undefined || SvgComponent === null) {
      console.error("Invalid SVG component passed to createIcon");
      return (
        <div
          className={finalClassName}
          style={finalStyle}
          title={title || "Invalid icon"}
        >
          <div className="w-full h-full bg-gray-300 rounded flex items-center justify-center text-xs">
            ?
          </div>
        </div>
      );
    }

    const isInteractive = Boolean(onClick);
    const accessibleName = title ?? (isInteractive ? "Icon" : undefined);
    const renderAsImage =
      typeof SvgComponent === "string" || isStaticImageData(SvgComponent);

    const content = renderAsImage ? (
      <Image
        src={SvgComponent as string | StaticImageData}
        alt={title || "icon"}
        width={sizeValue}
        height={sizeValue}
        unoptimized
        style={{
          objectFit: "contain",
          display: "block",
          color,
        }}
      />
    ) : isReactComponent(SvgComponent) ? (
      (() => {
        const Svg = SvgComponent as React.ComponentType<
          React.SVGProps<SVGSVGElement>
        >;
        return (
          <Svg
            style={{
              color,
              maxWidth: "100%",
              maxHeight: "100%",
              display: "block",
            }}
            {...props}
          />
        );
      })()
    ) : (
      // fallback if we got something unexpected
      <div className="w-full h-full bg-gray-300 rounded flex items-center justify-center text-xs">
        ?
      </div>
    );

    return isInteractive ? (
      <button
        type="button"
        className={finalClassName}
        style={finalStyle}
        onClick={onClick}
        aria-label={accessibleName}
      >
        {content}
      </button>
    ) : (
      <div
        className={finalClassName}
        style={finalStyle}
        aria-label={title}
        aria-hidden={!title}
      >
        {content}
      </div>
    );
  };

  // safe display name extraction
  let baseName = "SVG";
  if (isReactComponent(SvgComponent)) {
    const named = SvgComponent as React.ComponentType & {
      displayName?: string;
    };
    const namedWithName = named as { displayName?: string; name?: string };
    baseName = namedWithName.displayName || namedWithName.name || "SVG";
  } else if (typeof SvgComponent === "string") {
    baseName = SvgComponent.split("/").pop() || "SVG";
  } else if (isStaticImageData(SvgComponent)) {
    baseName = (SvgComponent as StaticImageData).src.split("/").pop() || "SVG";
  }

  IconComponent.displayName = `Icon(${baseName})`;

  return IconComponent;
};

export const AppStoreIcon = createIcon(appstore);
export const GooglePlayIcon = createIcon(googleplay);
export const LovelyIcon = createIcon(lovely);
export const DateIcon = createIcon(date);
export const CalendarIcon = createIcon(calendar);
export const SecurityIcon = createIcon(security);
export const VectorIcon = createIcon(bullet);
export const MenuIcon = createIcon(menu);
export const StarIcon = createIcon(star);
export const InformationIcon = createIcon(information);
export const LabScopeIcon = createIcon(labscope);
export const VidaAppIcon = createIcon(vidaApp);
export const LovelyWhiteIcon = createIcon(lovely_white);

export const HippaIcon = createIcon(Hippa);
export const Icons = {
  AppStore: AppStoreIcon,
  GooglePlay: GooglePlayIcon,
  Lovely: LovelyIcon,
  Date: DateIcon,
  Calendar: CalendarIcon,
  Security: SecurityIcon,
  Bullet: VectorIcon,
  Star: StarIcon,
  Information: InformationIcon,
  LabScope: LabScopeIcon,
  VidaApp: VidaAppIcon,
} as const;

export type { IconProps };
export type IconName = keyof typeof Icons;

interface FlexibleIconProps extends IconProps {
  name: IconName;
}

export const Icon: React.FC<FlexibleIconProps> = ({ name, ...props }) => {
  const IconComponent = Icons[name];
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Icons`);
    return null;
  }
  return <IconComponent {...props} />;
};
