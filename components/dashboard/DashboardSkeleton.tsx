export function DashboardSkeleton() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#080B0F]">
      <div className="hidden md:flex w-[240px] flex-shrink-0 bg-[#0D1117] border-r border-[#1E2A3A]" />
      <main className="flex-1 overflow-auto p-6 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-auto">
        <div className="col-span-full lg:col-span-2 h-52 rounded-2xl skeleton" />
        <div className="h-40 rounded-2xl skeleton" />
        <div className="h-40 rounded-2xl skeleton" />
        {[0,1,2,3].map(i => (
          <div key={i} className="h-44 rounded-2xl skeleton" />
        ))}
        <div className="col-span-full lg:col-span-2 h-40 rounded-2xl skeleton" />
      </main>
    </div>
  );
}
