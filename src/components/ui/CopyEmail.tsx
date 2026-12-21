"use client";

import { useState, useEffect } from "react";

interface CopyEmailProps {
  isPrimary?: boolean;
}

export function CopyEmail({ isPrimary }: CopyEmailProps = {}) {
  const [copied, setCopied] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("brunotager@gmail.com");
      setCopied(true);
    } catch (err) {
      console.error("Failed to copy email", err);
    }
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => {
        setCopied(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const accessibleLabel = copied
    ? "Email address brunotager@gmail.com copied to clipboard"
    : "Copy email address brunotager@gmail.com";

  if (isPrimary) {
    return (
      <>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={accessibleLabel}
          className="bg-brand-accent text-brand-text hover:bg-[#B88C32] px-[24px] py-3 rounded-full font-medium relative overflow-hidden inline-flex items-center justify-center min-w-[220px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
        >
          <span
            aria-hidden="true"
            className={`transition-all duration-200 ease-out ${
              copied ? "-translate-y-12 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            Copy email
          </span>
          <span
            aria-hidden="true"
            className={`absolute transition-all duration-200 ease-out ${
              copied ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            Copied. Let&apos;s Talk.
          </span>
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Copied brunotager@gmail.com to clipboard. Let's talk." : ""}
        </span>
      </>
    );
  }

  return (
    <div
      className="relative inline-block group"
      onMouseLeave={() => setTooltipDismissed(false)}
      onBlur={() => setTooltipDismissed(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setTooltipDismissed(true);
        }
      }}
    >
      <button
        type="button"
        onClick={handleCopy}
        aria-label={accessibleLabel}
        className="text-brand-text font-medium min-h-[28px] py-0.5 px-1 -mx-1 rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
      >
        <span className="relative overflow-hidden h-6 w-[145px] block">
          <span
            aria-hidden="true"
            className={`block transition-all w-full duration-200 ease-out ${
              copied
                ? "-translate-y-full opacity-0"
                : "translate-y-0 opacity-100 group-hover:text-brand-accent-dark group-focus-within:text-brand-accent-dark group-hover:underline group-focus-within:underline decoration-1 underline-offset-4"
            }`}
          >
            Copy email
          </span>
          <span
            aria-hidden="true"
            className={`block absolute top-0 left-0 whitespace-nowrap text-brand-accent-dark transition-all duration-200 ease-out ${
              copied ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            Copied. Let&apos;s Talk.
          </span>
        </span>
      </button>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Copied brunotager@gmail.com to clipboard. Let's talk." : ""}
      </span>

      {/* Tooltip */}
      <div
        aria-hidden="true"
        className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-brand-text text-brand-bg text-xs rounded transition-opacity duration-200 pointer-events-none whitespace-nowrap ${
          copied || tooltipDismissed
            ? "opacity-0"
            : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
        }`}
      >
        Click to copy
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-brand-text"></div>
      </div>
    </div>
  );
}
