import Link from "next/link";
import { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

interface AnimatedLinkProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href: string;
  openInNewTab?: boolean;
}

export function AnimatedLink(props: AnimatedLinkProps) {
  const { href, children, openInNewTab = false, className } = props;

  const style = twMerge(
    "relative group overflow-hidden hover:text-color-accent-hover",
    className,
  );

  return (
    <Link
      className={style}
      href={href}
      target={openInNewTab ? "_blank" : undefined}>
      {children}

      <div className="absolute w-full h-0.5 bg-color-accent-hover bottom-0 right-full group-hover:right-0 duration-150"></div>
    </Link>
  );
}
