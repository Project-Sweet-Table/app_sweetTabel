"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LogOut, UserCircle2 } from "lucide-react";
import { clearAdminToken } from "@/lib/api";

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  staffName?: string;
  staffRole?: string;
  rightAction?: ReactNode;
}

export function AdminHeader({
  title,
  subtitle,
  staffName = "Alfarabi",
  staffRole = "Staf",
  rightAction,
}: AdminHeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    clearAdminToken();
    router.push("/admin/login");
  };

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#E7DDD2] bg-[#FAF7F2]/95 px-6 py-4 backdrop-blur">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-tight text-[#2C1A12]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-sm text-[#6B5447]">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {rightAction}

        <div className="hidden items-center gap-2.5 rounded-lg border border-[#E7DDD2] bg-white px-3 py-1.5 sm:flex">
          <UserCircle2 className="h-5 w-5 text-[#8B5E3C]" />
          <div className="leading-tight">
            <p className="text-xs font-semibold text-[#2C1A12]">
              {staffName}
            </p>
            <p className="text-[11px] text-[#8B5E3C]">{staffRole}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          title="Keluar Portal"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7DDD2] bg-white px-3 py-2 text-xs font-medium text-[#2C1A12] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden md:inline">Keluar</span>
        </button>
      </div>
    </header>
  );
}