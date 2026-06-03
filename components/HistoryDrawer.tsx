'use client'

import { useState } from 'react'
import type { HistoryItem, Hook } from '@/types'

interface Props {
  history: HistoryItem[]
  onSelectItem: (item: HistoryItem) => void
  onClose: () => void
}

export default function HistoryDrawer({ history, onSelectItem, onClose }: Props) {
  const [tab, setTab] = useState<'all' | 'favorites'>('all')

  const favoritedEntries: Array<{ hook: Hook; item: HistoryItem }> = history.flatMap(item =>
    item.favorites
      .map(hookId => ({ hook: item.hooks.find(h => h.id === hookId), item }))
      .filter((e): e is { hook: Hook; item: HistoryItem } => e.hook !== undefined)
  )

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-80 sm:w-96 bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-purple-50">
          <h2 className="font-semibold text-gray-800 text-sm">历史记录</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-4 py-2.5 border-b border-gray-50">
          <button
            onClick={() => setTab('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              tab === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-purple-50'
            }`}
          >
            全部 {history.length > 0 && `(${history.length})`}
          </button>
          <button
            onClick={() => setTab('favorites')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              tab === 'favorites'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-purple-50'
            }`}
          >
            ⭐ 收藏 {favoritedEntries.length > 0 && `(${favoritedEntries.length})`}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {tab === 'all' ? (
            history.length === 0 ? (
              <p className="text-center text-gray-400 text-xs mt-12">暂无历史记录</p>
            ) : (
              history.map(item => (
                <button
                  key={item.id}
                  onClick={() => { onSelectItem(item); onClose() }}
                  className="w-full text-left bg-white border border-purple-50 rounded-xl p-3 hover:border-purple-200 hover:shadow-sm transition-all"
                >
                  <p className="font-medium text-gray-800 text-sm truncate">{item.formState.topic}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {item.formState.platform} · {item.formState.contentType} ·{' '}
                    {new Date(item.createdAt).toLocaleDateString('zh-CN', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  {item.favorites.length > 0 && (
                    <p className="text-[11px] text-yellow-500 mt-1">
                      ⭐ {item.favorites.length} 个已收藏
                    </p>
                  )}
                </button>
              ))
            )
          ) : (
            favoritedEntries.length === 0 ? (
              <p className="text-center text-gray-400 text-xs mt-12">还没有收藏的 Hook</p>
            ) : (
              favoritedEntries.map(({ hook, item }) => (
                <div
                  key={`${item.id}-${hook.id}`}
                  className="bg-white border border-purple-50 rounded-xl p-3"
                >
                  <p className="text-sm text-gray-800 leading-relaxed">{hook.text}</p>
                  <p className="text-[11px] text-gray-400 mt-1.5 truncate">
                    来自：{item.formState.topic} · {item.formState.platform}
                  </p>
                </div>
              ))
            )
          )}
        </div>
      </div>
    </>
  )
}
