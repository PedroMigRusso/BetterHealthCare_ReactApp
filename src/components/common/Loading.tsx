export function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center gap-6 p-8">
        <div className="relative w-20 h-20">
          <svg
            className="absolute inset-0 animate-spin h-20 w-20 text-transparent"
            style={{
              background: 'conic-gradient(from 0deg, #3b82f6 0deg, #3b82f6 45deg, #e5e7eb 45deg)',
              borderRadius: '50%',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center bg-white rounded-full">
            <span className="text-2xl font-bold text-blue-600">🏥</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-900">Loading Data</p>
          <p className="text-sm text-gray-600 mt-2">Please wait while we fetch your information...</p>
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}
