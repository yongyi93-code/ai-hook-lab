import type { HistoryItem } from '@/types'

const STORAGE_KEY = 'ahl_history'
const MAX_ITEMS = 20

export function getHistory(): HistoryItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as HistoryItem[]) : []
  } catch {
    return []
  }
}

export function saveHistory(item: HistoryItem): void {
  const current = getHistory()
  const updated = [item, ...current].slice(0, MAX_ITEMS)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
}

export function toggleFavorite(historyId: string, hookId: string): HistoryItem[] {
  const current = getHistory()
  const updated = current.map(item => {
    if (item.id !== historyId) return item
    const favorites = item.favorites.includes(hookId)
      ? item.favorites.filter(id => id !== hookId)
      : [...item.favorites, hookId]
    return { ...item, favorites }
  })
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}
