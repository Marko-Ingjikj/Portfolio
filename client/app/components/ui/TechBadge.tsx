import type { IconType } from "react-icons";

interface TechBadgeProps {
  name: string;
  icon: IconType;
  color?: string;
}

export function TechBadge({ name, icon: Icon, color }: TechBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-color-border px-3 py-1.5 text-xs text-color-ink-secondary">
      <Icon size={14} color={color} aria-hidden="true" />
      {name}
    </span>
  );
}
