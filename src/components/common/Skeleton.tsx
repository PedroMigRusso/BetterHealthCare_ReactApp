interface SkeletonProps {
  variant?: 'text' | 'card' | 'button' | 'avatar' | 'table'
  count?: number
  height?: string
  width?: string
  className?: string
}

export function Skeleton({
  variant = 'text',
  count = 1,
  height = '20px',
  width = '100%',
  className = '',
}: SkeletonProps) {
  if (variant === 'card') {
    return (
      <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg w-3/4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-full"></div>
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'avatar') {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="w-12 h-12 bg-gradient-to-r from-gray-200 to-gray-100 rounded-full"></div>
      </div>
    )
  }

  if (variant === 'button') {
    return (
      <div className={`animate-pulse h-10 bg-gradient-to-r from-blue-200 to-blue-100 rounded-lg ${width} ${className}`}></div>
    )
  }

  if (variant === 'table') {
    return (
      <div className={`bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden ${className}`}>
        <div className="animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="border-b border-gray-200 p-6 space-y-3">
              <div className="flex gap-4">
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-1/4"></div>
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-1/3"></div>
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-100 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-pulse space-y-2">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          style={{ height, width }}
          className={`bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg ${className}`}
        ></div>
      ))}
    </div>
  )
}
