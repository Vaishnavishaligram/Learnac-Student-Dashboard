export function CourseTileSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-surface-2 p-5 space-y-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl bg-surface-3 animate-pulse" />
        <div className="w-16 h-5 rounded-full bg-surface-3 animate-pulse" />
      </div>
      {/* Title */}
      <div className="space-y-2">
        <div className="w-3/4 h-4 rounded-md bg-surface-3 animate-pulse" />
        <div className="w-1/2 h-3 rounded-md bg-surface-3 animate-pulse" />
      </div>
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between">
          <div className="w-12 h-3 rounded bg-surface-3 animate-pulse" />
          <div className="w-8 h-3 rounded bg-surface-3 animate-pulse" />
        </div>
        <div className="h-1.5 w-full rounded-full bg-surface-3 animate-pulse" />
      </div>
    </div>
  )
}

export function HeroTileSkeleton() {
  return (
    <div className="col-span-full lg:col-span-2 rounded-2xl border border-border bg-surface-2 p-6 space-y-5">
      <div className="w-24 h-3 rounded bg-surface-3 animate-pulse" />
      <div className="space-y-2">
        <div className="w-48 h-8 rounded-lg bg-surface-3 animate-pulse" />
        <div className="w-64 h-8 rounded-lg bg-surface-3 animate-pulse" />
      </div>
      <div className="w-32 h-7 rounded-full bg-surface-3 animate-pulse" />
      <div className="grid grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-14 rounded-xl bg-surface-3 animate-pulse" />
        ))}
      </div>
    </div>
  )
}

export function ActivityTileSkeleton() {
  return (
    <div className="col-span-full lg:col-span-2 rounded-2xl border border-border bg-surface-2 p-5 space-y-4">
      <div className="w-32 h-4 rounded bg-surface-3 animate-pulse" />
      <div className="h-32 rounded-lg bg-surface-3 animate-pulse" />
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <HeroTileSkeleton />
      <ActivityTileSkeleton />
      {[...Array(4)].map((_, i) => (
        <CourseTileSkeleton key={i} />
      ))}
    </div>
  )
}
