import { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useLenis } from "@/components/layout/SmoothScrollProvider";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "Work", href: "#projects", id: "projects" },
  { name: "Open Source", href: "#open-source", id: "open-source" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Education", href: "#education", id: "education" },
  { name: "Credentials", href: "#achievements", id: "achievements" },
  { name: "Rooms", href: "#out-in-the-world", id: "out-in-the-world" },
  { name: "Trophies", href: "#trophy-cabinet", id: "trophy-cabinet" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const desktopLinks = navLinks.filter(link => link.id !== "contact");

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const lenisRef = useLenis();
  const menuButton = useRef<HTMLButtonElement>(null);

  const handleMobileNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);

    const section = document.getElementById(targetId);
    if (!section) return;

    const heading = section.querySelector<HTMLElement>("h1, h2") ?? section;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.history.pushState(null, "", `#${targetId}`);
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(section, { offset: -80, duration: 0.8 });
    } else {
      section.scrollIntoView({ behavior: "instant" });
    }
  };

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 24);

    let current = "home";
    for (const { id } of navLinks) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top;
        if (top <= 140) current = id;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [handleScroll]);

  useLayoutEffect(() => {
    if (!isMobileMenuOpen) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    menuButton.current?.focus({ preventScroll: true });

    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeAtDesktop = () => {
      if (desktop.matches) setIsMobileMenuOpen(false);
    };
    desktop.addEventListener("change", closeAtDesktop);
    return () => {
      root.style.overflow = overflow;
      desktop.removeEventListener("change", closeAtDesktop);
    };
  }, [isMobileMenuOpen]);

  const handleMenuKeys = (event: KeyboardEvent<HTMLElement>) => {
    if (!isMobileMenuOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setIsMobileMenuOpen(false);
      menuButton.current?.focus({ preventScroll: true });
      return;
    }
    if (event.key !== "Tab") return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button"))
      .filter((item) => item.getClientRects().length > 0 && !item.matches(":disabled"));
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <div
      role={isMobileMenuOpen ? "dialog" : undefined}
      aria-modal={isMobileMenuOpen || undefined}
      aria-label={isMobileMenuOpen ? "Site menu" : undefined}
      data-lenis-prevent={isMobileMenuOpen ? "" : undefined}
      onKeyDown={handleMenuKeys}
    >
      <header
        data-scrolled={isScrolled}
        className={`fixed inset-x-0 top-0 z-50 ${
          isMobileMenuOpen
            ? "flex h-dvh flex-col bg-card"
            : "pointer-events-none px-2 sm:px-4"
        }`}
      >
        <div className={`pointer-events-auto mx-auto w-full shrink-0 ${
          isMobileMenuOpen
            ? "border-b border-border/70 px-4 sm:px-6"
            : `max-w-[84rem] rounded-full border py-1.5 pl-4 pr-1.5 sm:pl-5 motion-safe:transition-[margin,background-color,border-color,box-shadow] motion-safe:duration-300 ${
                isScrolled
                  ? "mt-2 sm:mt-2.5 border-foreground/20 bg-card/95 shadow-[0_6px_24px_rgba(20,18,15,0.09)] backdrop-blur-xl"
                  : "mt-3 sm:mt-4 border-transparent bg-transparent"
              }`
        }`}>
          <div className={`flex items-center justify-between gap-2 ${isMobileMenuOpen ? "h-[4.5rem] sm:h-20" : ""}`}>
            <a
              href="#home"
              data-cursor="Home"
              data-cursor-tone="neutral"
              onClick={isMobileMenuOpen ? (event) => handleMobileNavigation(event, "home") : undefined}
              className="flex shrink-0 items-center gap-2 rounded-full font-sans text-base font-bold tracking-tight text-foreground hover:text-primary sm:text-lg"
            >
              <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="hidden w-7 min-[360px]:block sm:w-8" aria-hidden="true">
                <path d="m9 4-8 8 8 8m14-16 8 8-8 8" />
                <path d="M19 2 13 22" className="stroke-primary" />
              </svg>
              Gopal Gupta
            </a>

            <nav className="hidden xl:block" aria-label="Main Navigation">
              <ul className="flex items-center gap-0.5 min-[1360px]:gap-1">
                {desktopLinks.map(link => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      data-cursor={link.name}
                      aria-current={activeSection === link.id ? "location" : undefined}
                      className="flex h-9 items-center whitespace-nowrap rounded-full px-2.5 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground aria-[current=location]:bg-foreground aria-[current=location]:text-background min-[1360px]:px-3.5"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <ThemeToggle />
              <a
                href="#contact"
                data-cursor="Contact"
                aria-current={activeSection === "contact" ? "location" : undefined}
                className="hidden h-11 items-center gap-2 rounded-full bg-foreground px-5 font-mono text-xs font-semibold uppercase tracking-widest text-background transition-colors hover:bg-primary hover:text-primary-foreground aria-[current=location]:bg-primary aria-[current=location]:text-primary-foreground xl:inline-flex"
              >
                Contact <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <button
                ref={menuButton}
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex xl:hidden min-h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-foreground text-background px-3.5 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                data-cursor={isMobileMenuOpen ? "Close menu" : "Menu"}
                data-cursor-tone="neutral"
                aria-expanded={isMobileMenuOpen}
                aria-controls={isMobileMenuOpen ? "mobile-navigation" : undefined}
              >
                <span className="max-[359px]:sr-only">{isMobileMenuOpen ? "Close" : "Menu"}</span>
                {isMobileMenuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200 sm:px-6 xl:hidden"
          >
            <ul className="mx-auto max-w-7xl divide-y divide-border border-b border-border lg:mx-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      data-cursor={link.name}
                      data-cursor-tone="neutral"
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => handleMobileNavigation(e, link.id)}
                      className={`block py-3.5 font-sans text-[clamp(1.8rem,7.7vw,3.25rem)] font-bold leading-[1.08] tracking-tight outline-offset-[-2px] transition-colors sm:py-4 ${
                        isActive
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>
    </div>
  );
}
