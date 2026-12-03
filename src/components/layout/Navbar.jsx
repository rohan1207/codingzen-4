"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/layout/Logo";
import { navLinks } from "@/data/site";
import { INK, LINE, RED } from "@/lib/tokens";

function DesktopItem({ link, activeHref, onNavigate }) {
  const hasChildren = Array.isArray(link.children) && link.children.length > 0;
  const [open, setOpen] = useState(false);

  const active =
    activeHref === link.href ||
    link.children?.some((c) => c.href === activeHref);

  const itemClass = `relative inline-flex items-center gap-0.5 whitespace-nowrap rounded-full px-2.5 py-2 font-display text-[13px] font-medium tracking-[-0.02em] transition lg:px-3 lg:text-[14px] xl:gap-1 xl:px-4 xl:text-[15px] ${
    active || open ? "text-ink" : "text-txt hover:text-ink"
  }`;

  useEffect(() => {
    if (!hasChildren || !open) return undefined;
    const onPointerDown = (e) => {
      if (!e.target.closest?.(`[data-nav-menu="${link.label}"]`)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, hasChildren, link.label]);

  if (!hasChildren) {
    return (
      <a
        href={link.href}
        onClick={() => onNavigate(link.href)}
        aria-current={active ? "page" : undefined}
        className={itemClass}
      >
        {link.label}
        {active ? (
          <span
            aria-hidden
            className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full"
            style={{ backgroundColor: RED }}
          />
        ) : null}
      </a>
    );
  }

  return (
    <div
      className="relative"
      data-nav-menu={link.label}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className={itemClass}>
        <a
          href={link.href}
          onClick={() => onNavigate(link.href)}
          aria-current={active ? "page" : undefined}
          className="relative inline-flex items-center"
        >
          {link.label}
          {active ? (
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1.5 h-[2px] rounded-full"
              style={{ backgroundColor: RED }}
            />
          ) : null}
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`${link.label} menu`}
          className="inline-flex items-center"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          <ChevronDown
            size={13}
            strokeWidth={2.5}
            className={`transition ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 2 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 top-full z-50 pt-2"
          >
            <div
              className="min-w-[240px] overflow-hidden rounded-md border bg-white py-1 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.2)]"
              style={{ borderColor: "#E5DFD6" }}
            >
              {link.children.map((child) => {
                const childActive =
                  activeHref === child.href ||
                  (typeof child.href === "string" &&
                    child.href !== "/" &&
                    activeHref?.startsWith?.(child.href));
                return (
                  <a
                    key={`${link.label}-${child.label}`}
                    role="menuitem"
                    href={child.href}
                    {...(child.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    onClick={() => {
                      if (!child.external) onNavigate(child.href);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between gap-3 border-l-2 px-3.5 py-2.5 font-display text-[13px] font-medium tracking-[-0.01em] transition ${
                      childActive
                        ? "border-ember bg-[#F7F4EE] text-ink"
                        : "border-transparent text-[#5c564e] hover:border-[#D8D0C4] hover:bg-[#F7F4EE] hover:text-ink"
                    }`}
                  >
                    <span>{child.label}</span>
                    <ArrowUpRight
                      size={12}
                      strokeWidth={2.4}
                      className="shrink-0 opacity-35"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileItem({ link, activeHref, onNavigate }) {
  const hasChildren = Array.isArray(link.children) && link.children.length > 0;
  const [open, setOpen] = useState(false);
  const active =
    activeHref === link.href ||
    link.children?.some((c) => c.href === activeHref);

  if (!hasChildren) {
    return (
      <a
        href={link.href}
        onClick={() => onNavigate(link.href)}
        className={`flex min-h-[52px] items-center rounded-2xl px-4 py-3.5 font-display text-[16px] font-medium tracking-[-0.02em] transition ${
          active ? "bg-ink text-white" : "text-ink hover:bg-white"
        }`}
      >
        {link.label}
      </a>
    );
  }

  return (
    <div className="rounded-2xl">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[16px] font-medium tracking-[-0.02em] transition ${
          active || open ? "bg-white text-ink shadow-sm" : "text-ink hover:bg-white"
        }`}
      >
        {link.label}
        <ChevronDown
          size={18}
          className={`shrink-0 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="mt-1 mb-1 flex flex-col gap-0.5 rounded-2xl bg-white/70 py-1.5 pl-2">
              {link.children.map((child) => {
                const childActive =
                  activeHref === child.href ||
                  (typeof child.href === "string" &&
                    child.href !== "/" &&
                    activeHref?.startsWith?.(child.href));
                return (
                  <a
                    key={`${link.label}-${child.label}`}
                    href={child.href}
                    {...(child.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    onClick={() => {
                      if (!child.external) onNavigate(child.href);
                    }}
                    className={`min-h-[46px] rounded-xl border-l-2 px-4 py-2.5 font-display text-[15px] font-medium transition ${
                      childActive
                        ? "border-ember bg-[#F7F4EE] text-ink"
                        : "border-transparent text-[#5c564e] hover:border-[#D8D0C4] hover:bg-[#F7F4EE] hover:text-ink"
                    }`}
                  >
                    {child.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function TrialCta({ className = "" }) {
  return (
    <a
      href="#trial"
      className={`group inline-flex shrink-0 items-center gap-2 rounded-full py-2.5 pl-4 pr-4 font-display text-[13px] font-medium tracking-[-0.02em] text-white transition hover:brightness-110 sm:py-3 sm:pl-5 sm:pr-5 sm:text-[14px] ${className}`}
      style={{ backgroundColor: INK }}
    >
      Book free trial
      <ArrowUpRight size={14} strokeWidth={2.5} />
    </a>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(pathname || "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname && pathname !== "/") {
      setActiveHref(pathname);
      return undefined;
    }

    setActiveHref("/");

    const ids = navLinks
      .flatMap((l) => [l.href, ...(l.children?.map((c) => c.href) ?? [])])
      .map((h) => {
        if (typeof h !== "string") return null;
        if (h.startsWith("/#")) return h.slice(2);
        if (h.startsWith("#")) return h.slice(1);
        return null;
      })
      .filter(Boolean);

    const elements = [...new Set(ids)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const navigate = (href) => {
    setActiveHref(href);
    setOpen(false);
  };

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] ${
        open ? "overflow-visible" : "overflow-x-clip"
      } px-3 pt-[max(0.375rem,env(safe-area-inset-top))] sm:px-4 sm:pt-2 lg:px-5 lg:pt-2.5`}
    >
      {/* Desktop floating pill */}
      <div
        className="pointer-events-auto mx-auto hidden w-full max-w-[min(1200px,calc(100vw-2.5rem))] items-center justify-between gap-2 rounded-full border bg-white px-2.5 py-2 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.22)] transition xl:flex xl:gap-6 xl:px-5 xl:py-3"
        style={{ borderColor: LINE }}
      >
        <div className="shrink-0 pl-0.5 xl:pl-1">
          <Logo />
        </div>

        <nav className="flex min-w-0 flex-1 items-center justify-center gap-0.5 xl:gap-2">
          {navLinks.map((link) => (
            <DesktopItem
              key={link.label}
              link={link}
              activeHref={activeHref}
              onNavigate={navigate}
            />
          ))}
        </nav>

        <TrialCta />
      </div>

      {/* Mobile / tablet top bar — hide while full-screen menu is open */}
      {!open ? (
        <div
          className={`pointer-events-auto mx-auto flex w-full max-w-[min(1440px,calc(100vw-1.5rem))] items-center justify-between gap-2 rounded-full border border-white/50 px-2.5 py-1.5 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:gap-3 sm:px-3 sm:py-2 xl:hidden ${
            scrolled ? "bg-white/90" : "bg-white/70"
          }`}
        >
          <div className="min-w-0 max-w-[58%] shrink overflow-hidden sm:max-w-none">
            <Logo className="[&_img]:h-8 [&_img]:max-w-[140px] sm:[&_img]:h-10 sm:[&_img]:max-w-none" />
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <TrialCta className="!hidden sm:!inline-flex scale-95" />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-black/5 bg-white/90 text-ink sm:h-10 sm:w-10"
              aria-label="Open menu"
              aria-expanded={false}
              onClick={() => setOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      ) : null}

      {/* Full-screen phone menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto fixed inset-0 z-[60] flex h-dvh max-h-dvh flex-col overflow-hidden bg-[#F5F2EB] xl:hidden"
            style={{
              paddingTop: "max(0.75rem, env(safe-area-inset-top))",
              paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 px-4 pb-3 sm:px-5">
              <Logo className="[&_img]:h-9 [&_img]:max-w-[150px] sm:[&_img]:h-10" />
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full border bg-white text-ink shadow-sm"
                style={{ borderColor: LINE }}
                aria-label="Close menu"
                aria-expanded
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <nav
              className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 pb-4 [-webkit-overflow-scrolling:touch] sm:px-5"
              style={{ touchAction: "pan-y" }}
            >
              <div className="mx-auto flex w-full max-w-lg flex-col gap-1 pb-2">
                {navLinks.map((link) => (
                  <MobileItem
                    key={link.label}
                    link={link}
                    activeHref={activeHref}
                    onNavigate={navigate}
                  />
                ))}
              </div>
            </nav>

            <div
              className="shrink-0 border-t bg-white/90 px-4 pt-3 backdrop-blur-sm sm:px-5"
              style={{ borderColor: LINE }}
            >
              <a
                href="#trial"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 font-display text-[15px] font-medium text-white"
                style={{ backgroundColor: INK }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: RED }}
                />
                Book free trial
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
