import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatLakhs(value: number) {
  return `INR ${value}L`;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}
