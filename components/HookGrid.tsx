'use client'

import HookCard from './HookCard'
import type { Hook, FormState } from '@/types'

interface Props {
  hooks: Hook[]
  favorites: string[]
  meta: FormState
  onToggleFavorite: (hookId: string) => void
}

export default function HookGrid({ hooks, favorites, meta, onToggleFavorite }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-gray-700">
          生成结果{' '}
          <span className="text-purple-600">{hooks.length} 个</span>
        </p>
        <p className="text-xs text-gray-400 truncate max-w-xs">
          {meta.topic} · {meta.platform} · {meta.contentType}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hooks.map((hook, i) => (
          <HookCard
            key={hook.id}
            hook={hook}
            index={i}
            isFavorited={favorites.includes(hook.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  )
}
