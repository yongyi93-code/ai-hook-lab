'use client'

import { useState, useEffect } from 'react'
import InputPanel from '@/components/InputPanel'
import HookGrid from '@/components/HookGrid'
import HistoryDrawer from '@/components/HistoryDrawer'
import EmptyState from '@/components/EmptyState'
import LoadingSkeleton from '@/components/LoadingSkeleton'
import { getHistory, saveHistory, toggleFavorite } from '@/lib/storage'
import type { FormState, Hook, HistoryItem, GenerateErrorCode } from '@/types'

const ERROR_MESSAGES: Record<GenerateErrorCode, string> = {
  MISSING_API_KEY: '未配置 Gemini API Key。请在 .env.local 中添加 GEMINI_API_KEY=你的密钥，然后重启开发服务器。',
  INVALID_INPUT: '输入内容无效，请检查主题是否已填写。',
  CONTENT_BLOCKED: 'AI 拦截了该主题内容，请修改主题后重试。',
  RATE_LIMITED: 'API 请求频率过高，请稍后再试。',
  PARSE_ERROR: 'AI 返回格式异常，请重试。',
  TIMEOUT: '请求超时，请重试。',
  NETWORK_ERROR: '网络错误，请检查连接后重试。',
}

interface CurrentResult {
  hooks: Hook[]
  historyId: string
}

export default function Home() {
  const [formState, setFormState] = useState<FormState>({
    topic: '',
    platform: '小红书',
    contentType: '视频',
  })
  const [currentResult, setCurrentResult] = useState<CurrentResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<GenerateErrorCode | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  const handleGenerate = async () => {
    if (!formState.topic.trim() || loading) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })

      const data = await res.json()

      if (!res.ok) {
        setError((data.error as GenerateErrorCode) ?? 'NETWORK_ERROR')
        return
      }

      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        formState: { ...formState },
        hooks: data.hooks as Hook[],
        favorites: [],
      }

      saveHistory(newItem)
      const updated = getHistory()
      setHistory(updated)
      setCurrentResult({ hooks: data.hooks as Hook[], historyId: newItem.id })
    } catch {
      setError('NETWORK_ERROR')
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = (hookId: string) => {
    if (!currentResult) return
    const updated = toggleFavorite(currentResult.historyId, hookId)
    setHistory(updated)
  }

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setFormState(item.formState)
    setCurrentResult({ hooks: item.hooks, historyId: item.id })
    setError(null)
  }

  const currentFavorites =
    history.find(h => h.id === currentResult?.historyId)?.favorites ?? []

  return (
    <main className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white text-xs font-bold select-none">
              H
            </div>
            <span className="font-bold text-gray-900 tracking-tight">AI Hook Lab</span>
            <span className="text-[10px] bg-gradient-to-r from-purple-600 to-blue-500 text-white px-2 py-0.5 rounded-full">
              Beta
            </span>
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-purple-600 transition-colors"
          >
            <span>🕐</span>
            <span className="hidden sm:inline">历史</span>
            {history.length > 0 && (
              <span className="text-xs bg-purple-100 text-purple-600 rounded-full px-1.5 py-0.5 leading-none">
                {history.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <InputPanel
          formState={formState}
          onChange={setFormState}
          onGenerate={handleGenerate}
          loading={loading}
        />

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex gap-3">
            <span className="text-xl shrink-0">
              {error === 'MISSING_API_KEY' ? '🔑' : error === 'RATE_LIMITED' ? '⏳' : '⚠️'}
            </span>
            <div>
              <p className="text-sm font-semibold text-red-700 mb-1">生成失败</p>
              <p className="text-xs text-red-600 leading-relaxed">
                {ERROR_MESSAGES[error]}
              </p>
            </div>
          </div>
        )}

        {/* Results area */}
        {loading ? (
          <LoadingSkeleton />
        ) : currentResult ? (
          <HookGrid
            hooks={currentResult.hooks}
            favorites={currentFavorites}
            meta={formState}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : (
          !error && <EmptyState />
        )}
      </div>

      {/* History drawer */}
      {drawerOpen && (
        <HistoryDrawer
          history={history}
          onSelectItem={handleSelectHistoryItem}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </main>
  )
}
