"use client";

import { useEffect } from "react";
import Image, { type ImageProps } from "next/image";
import {
  CHRISTMAS_APPLE_ICON_SRC,
  CHRISTMAS_FAVICON_SRC,
  CHRISTMAS_LOGO_SRC,
  MAIN_APPLE_ICON_SRC,
  MAIN_FAVICON_SRC,
  MAIN_LOGO_SRC,
} from "@/app/lib/brandConfig";
import { useChristmasActive } from "@/app/lib/useChristmasActive";

export {
  MAIN_LOGO_SRC,
  CHRISTMAS_LOGO_SRC,
  CHRISTMAS_LOGO_EXPIRES_AT,
} from "@/app/lib/brandConfig";

type BrandLogoProps = Omit<ImageProps, "src" | "alt"> & {
  alt?: string;
};

export default function BrandLogo({
  alt = "Aarna Infra Developers logo",
  ...props
}: BrandLogoProps) {
  const isChristmasActive = useChristmasActive();

  return (
    <Image
      {...props}
      src={isChristmasActive ? CHRISTMAS_LOGO_SRC : MAIN_LOGO_SRC}
      alt={alt}
      unoptimized
    />
  );
}

export function DynamicFavicon() {
  const isChristmasActive = useChristmasActive();

  useEffect(() => {
    const iconHref = isChristmasActive ? CHRISTMAS_FAVICON_SRC : MAIN_FAVICON_SRC;
    const appleHref = isChristmasActive
      ? CHRISTMAS_APPLE_ICON_SRC
      : MAIN_APPLE_ICON_SRC;

    const iconLinks = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="icon"], link[rel="shortcut icon"]'
    );
    if (iconLinks.length === 0) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.sizes = "64x64";
      link.href = iconHref;
      document.head.appendChild(link);
    } else {
      iconLinks.forEach((link) => {
        link.href = iconHref;
        if (link.type !== "image/png") link.type = "image/png";
      });
    }

    const appleLinks = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="apple-touch-icon"]'
    );
    appleLinks.forEach((link) => {
      link.href = appleHref;
    });
  }, [isChristmasActive]);

  return null;
}
