import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(value: string) {
  // Enlever tous les caractères non-numériques
  const numbers = value.replace(/\D/g, '')
  // Ajouter des espaces tous les 3 chiffres
  return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
