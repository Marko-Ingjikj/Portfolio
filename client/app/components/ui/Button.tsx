import { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export type Variant = "primary" | "secondary";

const bgVariantClasses: Record<Variant, string> = {
  primary:
    "px-6 py-3 rounded-lg bg-color-accent-default hover:bg-color-accent-hover text-white",
  secondary: "px-6 py-3 rounded-lg border hover:bg-color-accent-soft",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: Variant;
}

export function Button(props: ButtonProps) {
  const { variant, children, className } = props;

  const buttonStyle = twMerge(
    `${bgVariantClasses[variant]} cursor-pointer duration-150`,
    className,
  );

  return <button className={buttonStyle}>{children}</button>;
}
