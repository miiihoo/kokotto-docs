import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'たった今'
  if (minutes < 60) return `${minutes}分前`
  if (hours < 24) return `${hours}時間前`
  if (days < 7) return `${days}日前`
  
  return d.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getBackgroundColorClass(color: string): string {
  const colorMap: Record<string, string> = {
    pastel_sky: 'bg-pastel-sky',
    pastel_pink: 'bg-pastel-pink',
    pastel_lemon: 'bg-pastel-lemon',
    pastel_lavender: 'bg-pastel-lavender',
    pastel_mint: 'bg-pastel-mint',
    gray: 'bg-default-gray',
  }
  return colorMap[color] || 'bg-default-gray'
}






