"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`relative py-2 transition-colors ${
        isActive
          ? "text-color-accent-default"
          : "text-color-ink-secondary hover:text-color-ink-primary"
      }`}>
      {children}

      <span
        className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ${
          isActive ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </Link>
  );
}
