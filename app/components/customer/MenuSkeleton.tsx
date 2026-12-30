"use client";

export function PackageSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-white border border-[#E7D8C7] overflow-hidden animate-pulse"
        >
          <div className="h-40 bg-[#EFE5D8]" />
          <div className="p-4 space-y-3">
            <div className="h-4 w-3/4 rounded-md bg-[#EFE5D8]" />
            <div className="space-y-1.5">
              <div className="h-3 w-full rounded-md bg-[#F5ECE1]" />
              <div className="h-3 w-2/3 rounded-md bg-[#F5ECE1]" />
            </div>
            <div className="pt-2 border-t border-[#F3EAE0] flex items-center justify-between">
              <div className="space-y-1">
                <div className="h-2.5 w-14 rounded bg-[#F5ECE1]" />
                <div className="h-4 w-20 rounded bg-[#EFE5D8]" />
              </div>
              <div className="h-8 w-20 rounded-xl bg-[#E6D8C7]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SignatureSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-[#FFFDF9] border border-[#E5D3BF] overflow-hidden animate-pulse"
        >
          <div className="h-44 bg-[#EFE5D8]" />
          <div className="p-4 space-y-3">
            <div className="h-4 w-2/3 rounded-md bg-[#EFE5D8]" />
            <div className="space-y-1.5">
              <div className="h-3 w-full rounded-md bg-[#F5ECE1]" />
              <div className="h-3 w-4/5 rounded-md bg-[#F5ECE1]" />
            </div>
            <div className="pt-2 border-t border-[#F3EAE0] flex items-center justify-between">
              <div className="h-4 w-20 rounded bg-[#EFE5D8]" />
              <div className="h-8 w-20 rounded-xl bg-[#E6D8C7]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CatalogSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-white border border-[#E7D8C7] p-3 flex gap-3.5 animate-pulse"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl bg-[#EFE5D8]" />
          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="h-4 w-3/5 rounded bg-[#EFE5D8]" />
                <div className="h-4 w-14 rounded-full bg-[#F5ECE1]" />
              </div>
              <div className="h-3 w-full rounded bg-[#F5ECE1]" />
              <div className="h-3 w-4/5 rounded bg-[#F5ECE1]" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="h-4 w-20 rounded bg-[#EFE5D8]" />
              <div className="h-8 w-20 rounded-xl bg-[#E6D8C7]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}