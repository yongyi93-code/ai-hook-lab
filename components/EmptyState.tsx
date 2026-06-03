// components/EmptyState.tsx
export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center text-3xl mb-4">
        ✨
      </div>
      <h2 className="text-lg font-semibold text-gray-700 mb-2">准备好了吗？</h2>
      <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
        输入你的内容主题，选择目标平台和内容类型，AI 将为你生成 10 个不同风格的爆款 Hook
      </p>
    </div>
  )
}
