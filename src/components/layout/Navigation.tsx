"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const PORTFOLIO_ITEMS = [
  { name: "Comet Ping Pong", role: "Operational UX", href: "/portfolio/comet-ping-pong" },
  { name: "Codiris", role: "Systems Architecture", href: "/portfolio/codiris" },
  { name: "Fit & Fun", role: "Behavioral Design", href: "/portfolio/fit-and-fun" },
  { name: "CycleBot", role: "Driving ROI", href: "/portfolio/cyclebot" },
  { name: "CCTA", role: "High-Trust UX", href: "/portfolio/ccta" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      if (window.location.pathname === "/") {
        const workSection = document.getElementById("work");
        const aboutSection = document.getElementById("about");

        let current = "";
        if (aboutSection && aboutSection.getBoundingClientRect().top <= 150) {
          current = "about";
        } else if (workSection && workSection.getBoundingClientRect().top <= 150) {
          current = "work";
        }
        setActiveSection(current);
      } else {
        setActiveSection("");
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape key dismissal & mobile menu focus trap / body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (dropdownOpen) {
          setDropdownOpen(false);
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          toggleButtonRef.current?.focus();
        }
      }

      if (e.key === "Tab" && mobileMenuOpen && mobileMenuRef.current && toggleButtonRef.current) {
        const menuLinks = Array.from(
          mobileMenuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
        );
        const focusable = [toggleButtonRef.current, ...menuLinks];
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dropdownOpen, mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isWorkActive = pathname.startsWith("/portfolio") || activeSection === "work";
  const isAboutActive = pathname.startsWith("/about") || activeSection === "about";
  const isResumeActive = pathname.startsWith("/resume");
  const isContactActive = pathname.startsWith("/contact");

  const activeNavClasses =
    "text-brand-accent-dark underline decoration-2 underline-offset-8 decoration-brand-accent";
  const inactiveNavClasses = "text-brand-text hover:text-brand-accent-dark";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          scrolled ? "py-4 bg-brand-bg border-b border-border-nav" : "py-8 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link
            href="/"
            aria-current={pathname === "/" && !activeSection ? "page" : undefined}
            className="font-medium text-brand-text hover:text-brand-accent-dark transition-colors duration-200 z-50 relative rounded px-1 -mx-1"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
              }
            }}
          >
            Bruno Tager
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            <div
              className="relative flex items-center"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              onFocus={() => setDropdownOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setDropdownOpen(false);
                }
              }}
            >
              <a
                href={pathname === "/" ? "#work" : "/#work"}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className={`font-medium transition-colors duration-200 py-2 rounded px-1 -mx-1 ${
                  isWorkActive ? activeNavClasses : inactiveNavClasses
                }`}
              >
                Case Studies
              </a>
              <div
                className={`absolute top-full left-0 pt-4 -mt-2 transition-opacity duration-200 w-64 ${
                  dropdownOpen
                    ? "visible opacity-100 pointer-events-auto"
                    : "invisible opacity-0 pointer-events-none"
                }`}
              >
                <div className="bg-brand-bg border border-border-light rounded-md p-2 flex flex-col gap-2 shadow-sm">
                  {PORTFOLIO_ITEMS.map((item) => {
                    const isItemActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isItemActive ? "page" : undefined}
                        onClick={() => setDropdownOpen(false)}
                        className="px-2 py-1.5 hover:bg-black/5 rounded group/item transition-colors duration-150"
                      >
                        <div
                          className={`font-semibold transition-colors duration-150 mb-0.5 ${
                            isItemActive
                              ? "text-brand-accent-dark underline decoration-2 underline-offset-4 decoration-brand-accent"
                              : "text-brand-text group-hover/item:text-brand-accent-dark group-focus-visible/item:text-brand-accent-dark"
                          }`}
                        >
                          {item.name}
                        </div>
                        <div className="text-sm text-brand-text/65">{item.role}</div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
            <Link
              href="/about"
              aria-current={pathname.startsWith("/about") ? "page" : undefined}
              className={`font-medium transition-colors duration-200 rounded px-1 -mx-1 ${
                isAboutActive ? activeNavClasses : inactiveNavClasses
              }`}
            >
              About
            </Link>
            <Link
              href="/resume"
              aria-current={isResumeActive ? "page" : undefined}
              className={`font-medium transition-colors duration-200 rounded px-1 -mx-1 ${
                isResumeActive ? activeNavClasses : inactiveNavClasses
              }`}
            >
              Resume
            </Link>
            <Link
              href="/contact"
              aria-current={isContactActive ? "page" : undefined}
              className={`font-medium transition-colors duration-200 rounded px-1 -mx-1 ${
                isContactActive ? activeNavClasses : inactiveNavClasses
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            className="md:hidden z-50 relative p-2 -mr-2 rounded"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <div aria-hidden="true" className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-[2px] bg-brand-text transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-[9px]" : ""
                }`}
              />
              <span
                className={`w-full h-[2px] bg-brand-text transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0 translate-x-1" : "opacity-100"
                }`}
              />
              <span
                className={`w-full h-[2px] bg-brand-text transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen ? true : undefined}
        className={`md:hidden fixed inset-0 bg-brand-bg z-40 transition-opacity duration-200 flex flex-col justify-center px-6 ${
          mobileMenuOpen
            ? "visible opacity-100 pointer-events-auto"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-8">
          <div>
            <div
              className={`text-sm font-semibold tracking-widest uppercase mb-4 ${
                isWorkActive ? "text-brand-accent-dark" : "text-brand-text/65"
              }`}
            >
              Case Studies
            </div>
            <div className="flex flex-col gap-4 pl-4 border-l border-border-light">
              {PORTFOLIO_ITEMS.map((item) => {
                const isItemActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isItemActive ? "page" : undefined}
                    className="flex flex-col group/item rounded py-0.5"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span
                      className={`text-xl font-medium transition-colors duration-150 ${
                        isItemActive
                          ? "text-brand-accent-dark underline decoration-2 underline-offset-4 decoration-brand-accent"
                          : "text-brand-text group-hover/item:text-brand-accent-dark"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="text-sm text-brand-text/65 mt-0.5">{item.role}</span>
                  </Link>
                );
              })}
            </div>
          </div>
          <Link
            href="/about"
            aria-current={pathname.startsWith("/about") ? "page" : undefined}
            onClick={() => setMobileMenuOpen(false)}
            className={`text-3xl font-semibold rounded w-fit ${
              isAboutActive
                ? "text-brand-accent-dark underline decoration-2 underline-offset-8 decoration-brand-accent"
                : "text-brand-text"
            }`}
          >
            About
          </Link>
          <Link
            href="/resume"
            aria-current={isResumeActive ? "page" : undefined}
            onClick={() => setMobileMenuOpen(false)}
            className={`text-3xl font-semibold rounded w-fit ${
              isResumeActive
                ? "text-brand-accent-dark underline decoration-2 underline-offset-8 decoration-brand-accent"
                : "text-brand-text"
            }`}
          >
            Resume
          </Link>
          <Link
            href="/contact"
            aria-current={isContactActive ? "page" : undefined}
            onClick={() => setMobileMenuOpen(false)}
            className={`text-3xl font-semibold rounded w-fit ${
              isContactActive
                ? "text-brand-accent-dark underline decoration-2 underline-offset-8 decoration-brand-accent"
                : "text-brand-text"
            }`}
          >
            Contact
          </Link>
        </nav>
      </div>
    </>
  );
}
