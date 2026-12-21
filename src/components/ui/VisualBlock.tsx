"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

interface AnimatedMediaProps {
  src: string;
  alt: string;
  mediaClasses: string;
  loop?: boolean;
}

function AnimatedMedia({ src, alt, mediaClasses, loop = true }: AnimatedMediaProps) {
  const isVideo = src.endsWith(".mp4");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyMotionPreference = (reduceMotion: boolean) => {
      if (reduceMotion) {
        setIsPaused(true);
        if (videoRef.current) {
          videoRef.current.pause();
        }
      } else {
        setIsPaused(false);
        if (videoRef.current) {
          videoRef.current.play().catch(() => {
            setIsPaused(true);
          });
        }
      }
    };

    applyMotionPreference(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      applyMotionPreference(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [src]);

  const togglePlayback = () => {
    if (isVideo && videoRef.current) {
      if (videoRef.current.paused || videoRef.current.ended) {
        if (videoRef.current.ended) {
          videoRef.current.currentTime = 0;
        }
        videoRef.current.play().catch(() => {});
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  const posterSrc = src.replace(/\.gif$/i, "-poster.png");
  const buttonAction = isPaused ? "Play" : "Pause";

  return (
    <div className="relative inline-flex justify-center max-w-full mx-auto">
      {isVideo ? (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop={loop}
          muted
          playsInline
          aria-label={alt}
          onPlay={() => setIsPaused(false)}
          onPause={() => setIsPaused(true)}
          onEnded={() => setIsPaused(true)}
          className={mediaClasses}
        />
      ) : (
        <Image
          src={isPaused ? posterSrc : src}
          alt={alt}
          width={1600}
          height={900}
          className={mediaClasses}
          unoptimized
        />
      )}

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={`${buttonAction} animation: ${alt}`}
        className="absolute bottom-3 right-3 z-10 bg-brand-text/85 hover:bg-brand-text text-brand-bg border border-white/20 backdrop-blur-sm px-3 py-1.5 min-h-[32px] rounded-full text-xs font-medium inline-flex items-center gap-1.5 shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-text"
      >
        {isPaused ? (
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          </svg>
        )}
        <span>{buttonAction}</span>
      </button>
    </div>
  );
}

export function VisualBlock({
  src,
  alt,
  className = "my-4",
  contained = false,
  loop = true,
}: {
  src?: string | string[];
  alt: string | string[];
  className?: string;
  contained?: boolean;
  loop?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (!src || src.length === 0) return null;

  if (typeof src === "string" && src.startsWith("placeholder:")) {
    const label = src.slice("placeholder:".length).trim();
    const placeholderAlt = Array.isArray(alt) ? alt[0] || label : alt || label;
    return (
      <div
        role="img"
        aria-label={placeholderAlt}
        className={`w-full aspect-[16/9] rounded-[16px] bg-border-light/40 border border-border-light flex items-center justify-center px-6 text-center text-brand-text/65 font-medium text-[15px] ${className}`}
      >
        <span>{label}</span>
      </div>
    );
  }

  const isAnimated = (path: string) =>
    path.endsWith(".mp4") || path.endsWith(".gif");

  if (Array.isArray(src)) {
    const getAltForSlide = (idx: number) => {
      if (Array.isArray(alt)) {
        return alt[idx] || `${alt[0] || "Case study visual"} (${idx + 1} of ${src.length})`;
      }
      return `${alt} (${idx + 1} of ${src.length})`;
    };

    const scrollToSlide = (idx: number) => {
      const el = scrollContainerRef.current;
      if (!el) return;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const targetLeft = idx === 0 ? 0 : el.scrollWidth;
      el.scrollTo({
        left: targetLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActiveIndex(idx);
    };

    return (
      <div
        role="region"
        aria-label="Design iteration comparison"
        className={`w-full relative flex flex-col ${className}`}
      >
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          aria-label="Comparison visuals"
          className="w-full relative flex justify-start sm:items-stretch overflow-x-auto snap-x snap-mandatory gap-2 sm:gap-4 md:gap-6 lg:gap-8 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
          onScroll={(e) => {
            const el = e.currentTarget;
            if (el.scrollLeft > el.clientWidth * 0.3) {
              setActiveIndex(1);
            } else {
              setActiveIndex(0);
            }
          }}
        >
          {src.flatMap((s, idx) => {
            const imageClasses = contained
              ? "h-auto block w-full max-w-[280px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[450px] mx-auto my-6 rounded-[8px]"
              : "w-auto max-w-full h-auto max-h-[70vh] block mx-auto";

            const innerContainerClasses = contained
              ? "w-full rounded-[16px] overflow-hidden relative bg-border-light/40 flex justify-center py-8 h-full"
              : "w-full rounded-[16px] overflow-hidden relative flex justify-center h-full";

            const slideAlt = getAltForSlide(idx);

            const imageNode = (
              <div
                key={`img-${idx}`}
                className="shrink-0 w-[88vw] sm:max-w-none sm:w-auto sm:flex-1 snap-start flex items-center"
              >
                <div className={innerContainerClasses}>
                  {isAnimated(s) ? (
                    <AnimatedMedia
                      src={s}
                      alt={slideAlt}
                      mediaClasses={imageClasses}
                      loop={loop}
                    />
                  ) : (
                    <Image
                      src={s}
                      alt={slideAlt}
                      width={1600}
                      height={900}
                      className={imageClasses}
                    />
                  )}
                </div>
              </div>
            );

            if (idx === 0 && src.length === 2) {
              const arrowNode = (
                <div
                  key="arrow"
                  aria-hidden="true"
                  className="shrink-0 flex items-center justify-center w-0 max-w-0 sm:max-w-[48px] sm:w-10 md:w-12 opacity-0 sm:opacity-100 overflow-hidden sm:overflow-visible pointer-events-none sm:pointer-events-auto"
                >
                  <div className="text-brand-accent-dark shrink-0 w-10 h-10 md:w-12 md:h-12 bg-brand-bg rounded-full flex items-center justify-center shadow-lg transform scale-50 sm:scale-100">
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5 md:w-6 md:h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              );
              return [imageNode, arrowNode];
            }

            return [imageNode];
          })}
        </div>

        {/* Mobile Pagination Controls */}
        {src.length > 1 && (
          <div
            role="group"
            aria-label="Choose comparison slide"
            className="flex sm:hidden justify-center items-center gap-1 mt-2 pb-1"
          >
            {src.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToSlide(i)}
                aria-label={`Show comparison image ${i + 1} of ${src.length}`}
                aria-current={activeIndex === i ? "true" : undefined}
                className="p-2 inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-dark"
              >
                <span
                  aria-hidden="true"
                  className={`block transition-all duration-300 rounded-full ${
                    activeIndex === i
                      ? "w-2.5 h-2.5 bg-brand-accent-dark"
                      : "w-2 h-2 bg-brand-text/30"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  const singleAlt = Array.isArray(alt) ? alt[0] || "" : alt;

  const imageClasses = contained
    ? "h-auto block w-full max-w-[280px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[450px] mx-auto my-6 rounded-[8px]"
    : "w-full md:w-auto md:max-w-full h-auto md:max-h-[80vh] block mx-auto rounded-[8px] md:rounded-[12px]";

  const containerClasses = contained
    ? `w-full rounded-[16px] overflow-hidden relative bg-border-light/40 flex justify-center py-8 ${className}`
    : `w-full rounded-[16px] overflow-hidden relative flex justify-center ${className}`;

  return (
    <div className={containerClasses}>
      {isAnimated(src) ? (
        <AnimatedMedia
          src={src}
          alt={singleAlt}
          mediaClasses={imageClasses}
          loop={loop}
        />
      ) : (
        <Image
          src={src}
          alt={singleAlt}
          width={1600}
          height={900}
          className={imageClasses}
        />
      )}
    </div>
  );
}
