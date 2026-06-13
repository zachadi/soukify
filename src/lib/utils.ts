import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export const MOROCCAN_CITIES = [
  "Casablanca","Rabat","Marrakech","Fès","Tanger","Agadir","Meknès",
  "Oujda","Kénitra","Tétouan","Safi","Mohammedia","El Jadida",
  "Béni Mellal","Nador","Taza","Settat","Berrechid","Khémisset",
  "Inezgane","Khouribga","Guelmim","Berkane","Taourirt","Khénifra",
  "Dakhla","Laâyoune",
];

export function formatPrice(price: number): string {
  return `${price.toLocaleString("fr-MA")} MAD`;
}

export const ORDER_STATUS_LABELS: Record<string, { label: string; color: string }> = {
  NOUVEAU:  { label: "Nouveau",  color: "bg-blue-100 text-blue-800" },
  CONFIRME: { label: "Confirmé", color: "bg-yellow-100 text-yellow-800" },
  LIVRE:    { label: "Livré",    color: "bg-green-100 text-green-800" },
  ANNULE:   { label: "Annulé",   color: "bg-red-100 text-red-800" },
};

export function generateStoreId(length = 8): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export function generateUniqueSlug(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}
