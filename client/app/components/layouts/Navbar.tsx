import { NavLink } from "@/app/components/ui/NavLink";
import Link from "next/link";

export function Navbar() {
  return (
    <div className="bg-color-surface border-color-border border-b flex justify-center sticky top-0">
      <div className="flex items-center justify-between py-2 px-5 max-w-7xl w-full">
        <div className="flex gap-1.5 items-center cursor-default">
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

        <div className="flex items-center gap-4.5">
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
      </div>
    </div>
  );
}
