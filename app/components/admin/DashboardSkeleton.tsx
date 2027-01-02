export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Skeleton 4 Kartu Statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#E5DDD3] bg-white p-5 space-y-3"
          >
            <div className="h-3.5 w-24 rounded bg-[#EFE8DF]" />
            <div className="h-7 w-16 rounded bg-[#E5DDD3]" />
            <div className="h-3 w-32 rounded bg-[#F5F0E9]" />
          </div>
        ))}
      </div>

      {/* Skeleton Tabel Pesanan */}
      <div className="rounded-xl border border-[#E5DDD3] bg-white p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-5 w-44 rounded bg-[#E5DDD3]" />
          <div className="h-8 w-56 rounded-lg bg-[#EFE8DF]" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="h-12 w-full rounded-lg bg-[#F5F0E9]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}