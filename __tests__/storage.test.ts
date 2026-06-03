import { getHistory, saveHistory, toggleFavorite } from '@/lib/storage'
import type { HistoryItem } from '@/types'

function makeItem(id: string, favorites: string[] = []): HistoryItem {
  return {
    id,
    createdAt: Date.now(),
    formState: { topic: 'test', platform: '小红书', contentType: '图文' },
    hooks: [],
    favorites,
  }
}

beforeEach(() => localStorage.clear())

describe('getHistory', () => {
  it('returns empty array when localStorage is empty', () => {
    expect(getHistory()).toEqual([])
  })
})

describe('saveHistory', () => {
  it('prepends new item so newest is first', () => {
    saveHistory(makeItem('a'))
    saveHistory(makeItem('b'))
    const history = getHistory()
    expect(history[0].id).toBe('b')
    expect(history[1].id).toBe('a')
  })

  it('caps at 20 items, discarding oldest', () => {
    for (let i = 0; i < 22; i++) saveHistory(makeItem(String(i)))
    expect(getHistory()).toHaveLength(20)
  })
})

describe('toggleFavorite', () => {
  it('adds hookId to favorites when not present', () => {
    saveHistory(makeItem('hist1'))
    const updated = toggleFavorite('hist1', 'hook-a')
    expect(updated.find(h => h.id === 'hist1')!.favorites).toContain('hook-a')
  })

  it('removes hookId from favorites when already present', () => {
    saveHistory(makeItem('hist1', ['hook-a']))
    const updated = toggleFavorite('hist1', 'hook-a')
    expect(updated.find(h => h.id === 'hist1')!.favorites).not.toContain('hook-a')
  })

  it('returns updated history array', () => {
    saveHistory(makeItem('hist1'))
    const result = toggleFavorite('hist1', 'hook-b')
    expect(Array.isArray(result)).toBe(true)
  })
})
