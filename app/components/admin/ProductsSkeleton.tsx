export function ProductsSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Skeleton Bar Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD5] bg-white p-4">
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="h-8 w-20 rounded-full bg-[#EFE8DF]"
            />
          ))}
        </div>
        <div className="h-9 w-56 rounded-lg bg-[#EFE8DF]" />
      </div>

      {/* Skeleton Baris Tabel Menu */}
      <div className="rounded-2xl border border-[#E8DFD5] bg-white p-5 space-y-3">
        <div className="h-10 w-full rounded-lg bg-[#F5F0E9]" />
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-4 border-t border-[#EFE9E1] pt-3"
          >
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-[#EFE8DF]" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-40 rounded bg-[#E5DDD3]" />
                <div className="h-3 w-56 rounded bg-[#F5F0E9]" />
              </div>
            </div>
            <div className="h-6 w-20 rounded-full bg-[#EFE8DF]" />
            <div className="h-4 w-24 rounded bg-[#E5DDD3]" />
            <div className="h-8 w-28 rounded-lg bg-[#F5F0E9]" />
          </div>
        ))}
      </div>
    </div>
  );
}