import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely — later classes override earlier
 * conflicting ones (e.g. cn("p-2", isLarge && "p-4") won't leave both).
 * Every shared component uses this instead of template-string classNames.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}