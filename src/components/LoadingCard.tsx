export function LoadingCard() {
  return (
    <div className="rounded-xl bg-gray-200 dark:bg-gray-700 p-6 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="h-4 w-4 bg-gray-300 dark:bg-gray-600 rounded mr-2"></div>
          <div className="h-6 w-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
        <div className="h-8 w-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="h-12 w-20 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
          <div className="h-4 w-24 bg-gray-300 dark:bg-gray-600 rounded mb-1"></div>
          <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
        <div className="text-center">
          <div className="h-20 w-20 bg-gray-300 dark:bg-gray-600 rounded-full mb-2"></div>
          <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center space-x-2">
            <div className="h-4 w-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div>
              <div className="h-3 w-12 bg-gray-300 dark:bg-gray-600 rounded mb-1"></div>
              <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-4 border-t border-gray-300 dark:border-gray-600">
        <div>
          <div className="h-3 w-12 bg-gray-300 dark:bg-gray-600 rounded mb-1"></div>
          <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
        <div>
          <div className="h-3 w-12 bg-gray-300 dark:bg-gray-600 rounded mb-1"></div>
          <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>
    </div>
  );
}

export function LoadingGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(count)].map((_, i) => (
        <LoadingCard key={i} />
      ))}
    </div>
  );
}