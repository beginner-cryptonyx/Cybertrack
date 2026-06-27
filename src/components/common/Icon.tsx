import * as Icons from "lucide-react";
import type React from "react";

type IconProps = {
  name: keyof typeof Icons;
  className?: string;
};

export type IconName = keyof typeof Icons;

export default function Icon({ name, className }: IconProps) {
  const LucideIcon = Icons[name] as React.ElementType;

  if (!LucideIcon) return null; // safety

  return <LucideIcon className={className} />;
}