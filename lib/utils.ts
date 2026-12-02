import type { ComponentType } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Globe, Briefcase } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isMobile() {
  if (typeof window === "undefined") return false;
  return window.innerWidth <= 768;
}

export type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export function getSocialIcon(name: string): IconComponent {
  switch (name) {
    case "Github":
      return SiGithub;
    case "Globe":
      return Globe;
    case "Briefcase":
      return Briefcase;
    default:
      return Globe;
  }
}
