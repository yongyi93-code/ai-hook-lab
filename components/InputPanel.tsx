'use client'

import type { FormState, Platform, ContentType } from '@/types'

const PLATFORMS: Platform[] = ['小红书', '抖音', 'Facebook', 'YouTube', 'Instagram', 'X']
const CONTENT_TYPES: ContentType[] = ['视频', '图文', '产品广告', '教程', '观点文']

interface Props {
  formState: FormState
  onChange: (state: FormState) => void
  onGenerate: () => void
  loading: boolean
}

export default function InputPanel({ formState, onChange, onGenerate, loading }: Props) {
  const canGenerate = formState.topic.trim().length > 0 && !loading

  return (
    <div className="text-center space-y-6">
      {/* Hero text */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
          一键生成 10 个爆款 Hook
        </h1>
        <p className="text-sm text-gray-500">
          输入主题 · 选平台 · AI 帮你写出让人停不下来的开头
        </p>
      </div>

      {/* Input card */}
      <div className="bg-white border-[1.5px] border-purple-100 rounded-2xl p-5 shadow-sm shadow-purple-50 space-y-4 text-left">
        {/* Topic */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
            主题
          </label>
          <input
            type="text"
            value={formState.topic}
            onChange={e => onChange({ ...formState, topic: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && canGenerate && onGenerate()}
            placeholder="例：减脂期间如何控制食欲、30天学会吉他..."
            className="w-full px-4 py-2.5 bg-purple-50/40 border border-purple-100 rounded-xl text-sm text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300"
          />
        </div>

        {/* Platform */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
            平台
          </label>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map(p => (
              <button
                key={p}
                onClick={() => onChange({ ...formState, platform: p })}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  formState.platform === p
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-purple-50 hover:text-purple-600 border border-transparent hover:border-purple-100'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Content type + Generate button */}
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
              内容类型
            </label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_TYPES.map(ct => (
                <button
                  key={ct}
                  onClick={() => onChange({ ...formState, contentType: ct })}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    formState.contentType === ct
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 border border-transparent hover:border-blue-100'
                  }`}
                >
                  {ct}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={onGenerate}
            disabled={!canGenerate}
            className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              canGenerate
                ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:shadow-md hover:shadow-purple-200 active:scale-95'
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }`}
          >
            {loading ? '生成中…' : '✨ 生成 Hook'}
          </button>
        </div>
      </div>
    </div>
  )
}
