"use client";

import { LogOut, UserCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdminAuth } from "@/hooks/useAdminAuth";

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
}

export function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  const { user, logoutSession } = useAdminAuth(false);

  const handleLogout = () => {
    logoutSession();
    toast.success("Berhasil keluar dari portal staf.");
  };

  return (
    <header className="flex flex-col gap-3 border-b border-[#E5DDD3] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-bold text-[#2C1A12]">{title}</h1>
        {subtitle && (
          <p className="text-xs text-[#6B5B53] mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-[#E5DDD3] bg-[#FAF7F2] px-3 py-1.5">
          <UserCircle2 className="h-4 w-4 text-[#8B4E1B]" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#2C1A12]">
              {user?.nama || "Staf SweetTable"}
            </span>
            <Badge
              variant="secondary"
              className="bg-[#2C1A12] text-[10px] text-white hover:bg-[#2C1A12]"
            >
              {user?.role || "STAFF"}
            </Badge>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="border-[#E5DDD3] text-[#2C1A12] hover:bg-red-50 hover:text-red-700 hover:border-red-200"
        >
          <LogOut className="mr-1.5 h-3.5 w-3.5" />
          Keluar
        </Button>
      </div>
    </header>
  );
}