export function CoursesSkeleton() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-[#1E2A3A] bg-[#0D1117] p-5 space-y-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-xl skeleton" />
            <div className="w-14 h-5 rounded-full skeleton" />
          </div>
          <div className="space-y-2">
            <div className="h-4 rounded skeleton w-3/4" />
            <div className="h-3 rounded skeleton w-1/2" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <div className="h-3 rounded skeleton w-12" />
              <div className="h-3 rounded skeleton w-8" />
            </div>
            <div className="h-1.5 rounded-full skeleton" />
          </div>
        </div>
      ))}
    </>
  );
}
