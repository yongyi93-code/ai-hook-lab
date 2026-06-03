// components/HookCard.tsx
'use client'

import { useState } from 'react'
import type { Hook } from '@/types'

const TAG_COLORS: Record<string, string> = {
  情绪共鸣: 'bg-pink-50 text-pink-600 border-pink-100',
  痛点直击: 'bg-red-50 text-red-600 border-red-100',
  悬念开场: 'bg-purple-50 text-purple-600 border-purple-100',
  数字冲击: 'bg-blue-50 text-blue-600 border-blue-100',
  反常识: 'bg-orange-50 text-orange-600 border-orange-100',
  故事引入: 'bg-amber-50 text-amber-600 border-amber-100',
  提问式: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  实用干货: 'bg-green-50 text-green-600 border-green-100',
  冲突感: 'bg-rose-50 text-rose-600 border-rose-100',
  权威背书: 'bg-indigo-50 text-indigo-600 border-indigo-100',
}

const DEFAULT_TAG_COLOR = 'bg-gray-50 text-gray-600 border-gray-100'

interface Props {
  hook: Hook
  index: number
  isFavorited: boolean
  onToggleFavorite: (hookId: string) => void
}

export default function HookCard({ hook, index, isFavorited, onToggleFavorite }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(hook.text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const scorePercent = Math.min(100, (hook.clickScore / 10) * 100)
  const isHighScore = hook.clickScore >= 9

  return (
    <div
      className={`bg-white rounded-2xl p-4 flex flex-col gap-3 transition-shadow hover:shadow-md ${
        isHighScore
          ? 'border-[1.5px] border-purple-200 shadow-sm shadow-purple-50'
          : 'border border-gray-100'
      }`}
    >
      {/* Header: index + tags + actions */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 flex-1">
          <span className="text-[10px] text-gray-300 font-medium mt-0.5">#{index + 1}</span>
          {hook.styleTags.map(tag => (
            <span
              key={tag}
              className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${
                TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-1 shrink-0">
          <button
            onClick={handleCopy}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
            title="复制文案"
          >
            {copied ? '✓' : '📋'}
          </button>
          <button
            onClick={() => onToggleFavorite(hook.id)}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
              isFavorited
                ? 'text-yellow-500 bg-yellow-50'
                : 'text-gray-300 hover:text-yellow-400 hover:bg-yellow-50'
            }`}
            title={isFavorited ? '取消收藏' : '收藏'}
          >
            ⭐
          </button>
        </div>
      </div>

      {/* Hook text */}
      <p className="text-sm text-gray-800 leading-relaxed flex-1">{hook.text}</p>

      {/* Click score */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-purple-50 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
            style={{ width: `${scorePercent}%` }}
          />
        </div>
        <span className="text-xs font-bold text-purple-600 w-8 text-right">
          {hook.clickScore.toFixed(1)}
        </span>
        <span className="text-[10px] text-gray-400">点击欲</span>
      </div>

      {/* Reason */}
      <p className="text-[11px] text-gray-400 leading-relaxed border-t border-gray-50 pt-2">
        {hook.reason}
      </p>
    </div>
  )
}
