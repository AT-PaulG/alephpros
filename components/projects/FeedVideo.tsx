"use client";

import { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/data/gallery";

/**
 * Job video in the photo feed. Like Instagram, it plays by itself (silent) while it's on screen and
 * stops when scrolled away. Visitors who ask for reduced motion press play instead.
 * Nothing but the still downloads until then.
 */
export function FeedVideo({
  photo,
  main,
}: {
  photo: GalleryPhoto;
  /** The video is what the page is about (its own page), so its details load right away. */
  main?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        // A browser may refuse to autoplay (data saver); the controls still work.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={photo.video}
      poster={photo.src}
      width={photo.width}
      height={photo.height}
      aria-label={photo.alt}
      controls
      muted
      loop
      playsInline
      preload={main ? "metadata" : "none"}
      className="block max-h-[85svh] w-full bg-black object-contain"
    />
  );
}
