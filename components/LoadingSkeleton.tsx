// components/LoadingSkeleton.tsx
function SkeletonCard() {
  return (
    <div className="bg-white border border-purple-100 rounded-2xl p-4 animate-pulse">
      <div className="flex gap-2 mb-3">
        <div className="h-5 w-16 bg-purple-100 rounded-full" />
        <div className="h-5 w-12 bg-blue-50 rounded-full" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-5/6" />
        <div className="h-3 bg-gray-100 rounded w-4/6" />
      </div>
      <div className="flex items-center gap-2 mb-3">
        <div className="h-2 w-24 bg-purple-50 rounded-full" />
        <div className="h-4 w-6 bg-purple-100 rounded" />
      </div>
      <div className="space-y-1.5">
        <div className="h-2.5 bg-gray-50 rounded w-full" />
        <div className="h-2.5 bg-gray-50 rounded w-4/5" />
      </div>
    </div>
  )
}

export default function LoadingSkeleton() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="h-4 w-32 bg-gray-100 rounded animate-pulse" />
        <div className="h-3 w-48 bg-gray-50 rounded animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  )
}
