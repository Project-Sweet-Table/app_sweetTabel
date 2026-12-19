"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Coffee,
  ClipboardList,
  UtensilsCrossed,
  LayoutGrid,
  LogOut,
} from "lucide-react";
import { clearAdminToken } from "@/lib/api";

interface AdminSidebarProps {
  activeOrderCount?: number;
  staffName?: string;
  staffRole?: string;
}

const NAV_ITEMS = [
  {
    label: "Pesanan Masuk",
    href: "/admin/dashboard",
    icon: ClipboardList,
    showBadge: true,
  },
  {
    label: "Kelola Menu",
    href: "/admin/products",
    icon: UtensilsCrossed,
    showBadge: false,
  },
  {
    label: "Daftar Meja",
    href: "/admin/tables",
    icon: LayoutGrid,
    showBadge: false,
  },
];

export function AdminSidebar({
  activeOrderCount = 0,
  staffName = "Alfarabi",
  staffRole = "Staf",
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    clearAdminToken();
    router.push("/admin/login");
  };

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col justify-between bg-[#2C1A12] text-[#FAF7F2] sticky top-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C68B59] text-[#2C1A12]">
            <Coffee className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold leading-tight tracking-wide">
              SweetTable
            </h1>
            <p className="text-xs text-[#D7A86E]">Admin &amp; Dapur Panel</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="mt-6 space-y-1.5 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#C68B59]/20 text-[#F5D7B2] border border-[#C68B59]/40"
                    : "text-[#E5DCD3] hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>

                {item.showBadge && activeOrderCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-xs font-bold text-white">
                    {activeOrderCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Staff Profile & Logout */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C68B59]/30 text-sm font-bold text-[#F5D7B2]">
            {staffName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {staffName}
            </p>
            <p className="text-xs text-[#D7A86E]">{staffRole}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#E5DCD3] transition-colors hover:bg-red-600/20 hover:border-red-400/40 hover:text-red-200 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          Keluar Portal
        </button>
      </div>
    </aside>
  );
}