import type { HTMLAttributes } from "react";
import Icon, {type IconName} from "./Icon";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  icon: IconName;
  title: string;
  description?: string;
}

export default function Card({
  icon,
  title,
  description,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:bg-surface-hover hover:-translate-y-1"
      {...props}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon name={icon}></Icon>
        </div>

        <h3 className="text-lg font-semibold text-text">
          {title}
        </h3>
      </div>

      {description && (
        <p className="text-sm leading-relaxed text-text-muted">
          {description}
        </p>
      )}
    </div>
  );
}