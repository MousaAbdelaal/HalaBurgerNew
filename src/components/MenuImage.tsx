"use client";

import { useState } from "react";
import Image from "next/image";
import type { MenuItem } from "@/data/menu";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH) return path;
  if (path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

export function getFallbackFoodImage(item?: Pick<MenuItem, "category" | "isSpicy" | "name">): string {
  if (!item) return withBasePath("/images/hero-burger.jpg");
  const text = `${item.category} ${item.name.en} ${item.name.ar}`.toLowerCase();
  if (text.includes("box") || text.includes("بوكس")) {
    return withBasePath("/images/sharing-box.jpg");
  }
  if (
    text.includes("fries") ||
    text.includes("wrap") ||
    text.includes("side") ||
    text.includes("sauce") ||
    text.includes("بطاطس") ||
    text.includes("راب")
  ) {
    return withBasePath("/images/sides-fries.jpg");
  }
  if (
    item.isSpicy ||
    text.includes("chicken") ||
    text.includes("nashville") ||
    text.includes("crispy") ||
    text.includes("دجاج") ||
    text.includes("ناشفيل") ||
    text.includes("كريسبي")
  ) {
    return withBasePath("/images/spicy-chicken.jpg");
  }
  if (
    text.includes("old") ||
    text.includes("classic") ||
    text.includes("أولد") ||
    text.includes("كلاسيك")
  ) {
    return withBasePath("/images/classic-beef.jpg");
  }
  return withBasePath("/images/hero-burger.jpg");
}

interface MenuImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function MenuImage({
  src,
  fallbackSrc,
  alt,
  sizes,
  priority = false,
  className,
}: MenuImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const normalizedSrc = withBasePath(src);
  const normalizedFallback = withBasePath(fallbackSrc);
  const resolvedSrc = failedSrc === normalizedSrc ? normalizedFallback : normalizedSrc || normalizedFallback;

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      fill
      priority={priority}
      loading="eager"
      sizes={sizes}
      className={className}
      onError={() => {
        if (resolvedSrc !== normalizedFallback) {
          setFailedSrc(normalizedSrc);
        }
      }}
    />
  );
}
