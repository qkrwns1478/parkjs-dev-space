import { twMerge } from "tailwind-merge";
import { techIconMap } from "../utils/techIcons";

interface TechTagProps {
  name: string;
  size?: "sm" | "md";
  className?: string;
}

export default function TechTag({ name, size = "sm", className = "" }: TechTagProps) {
  const Icon = techIconMap[name];
  return (
    <span
      className={twMerge(
        "inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2 font-mono text-fg-muted",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1.5 text-sm",
        className
      )}
    >
      {Icon && <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden />}
      {name}
    </span>
  );
}

export function TechTagList({ items, size }: { items: string[]; size?: "sm" | "md" }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t}>
          <TechTag name={t} size={size} />
        </li>
      ))}
    </ul>
  );
}
