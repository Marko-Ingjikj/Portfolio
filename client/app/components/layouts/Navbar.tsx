"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "@/app/components/ui/NavLink";
import Link from "next/link";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={navRef}
      className="bg-color-surface border-color-border border-b flex justify-center sticky top-0 z-50">
      <div className="relative flex items-center justify-between py-2 px-5 max-w-7xl w-full">
        <Link href={"/"} className="cursor-pointer">
          <div className="flex gap-1.5 items-center">
            <div className="bg-black rounded-xl h-10 w-10 flex justify-center items-center text-white font-bold">
              <span>MI</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="leading-none font-bold">Marko Ingjikj</span>
              <span className="leading-none text-color-ink-muted">
                Web Developer
              </span>
            </div>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-4.5">
          <div className="flex items-center gap-3">
            <nav className="flex items-center gap-3">
              <NavLink href="/">About</NavLink>
              <NavLink href="/portfolio">Portfolio</NavLink>
              <NavLink href="/contact">Contact</NavLink>
            </nav>
          </div>
          <div className="bg-color-accent-default px-2.5 py-0.5 rounded-2xl">
            <span className="text-white text-14 font-bold">
              Available for work
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center gap-1 w-8 h-8 rounded border border-color-border"
          aria-label="Toggle menu">
          <span
            className={`h-0.5 w-5 bg-black transition-transform duration-200 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-black transition-opacity duration-200 ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-black transition-transform duration-200 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 md:hidden bg-color-surface border-b border-color-border px-5 py-4 flex flex-col gap-4 shadow-md z-50">
            <nav className="flex flex-col gap-3">
              <NavLink href="/">About</NavLink>
              <NavLink href="/portfolio">Portfolio</NavLink>
              <NavLink href="/contact">Contact</NavLink>
            </nav>
            <div className="bg-color-accent-default px-2.5 py-0.5 rounded-2xl self-start">
              <span className="text-white text-14 font-bold">
                Available for work
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
