"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Coffee, Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { API_BASE_URL, setAdminToken } from "@/lib/api";
import type { LoginResponse } from "@/lib/admin-types";

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("kasir_alfarabi");
  const [password, setPassword] = useState("sweettable123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      setErrorMsg("Username staf wajib diisi.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password minimal 6 karakter.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: trimmedUsername,
          password,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as Partial<LoginResponse> & {
          token?: string;
          data?: { access_token?: string };
        };
        const token =
          data.access_token || data.token || data.data?.access_token;

        if (token) {
          setAdminToken(token);
        }

        router.push("/admin/dashboard");
        return;
      }

      // Mode preview Progres 1 jika endpoint /api/auth/login belum tersedia (404)
      if (res.status === 404) {
        router.push("/admin/dashboard");
        return;
      }

      const errData = (await res.json().catch(() => ({}))) as {
        message?: string | string[];
      };
      const message = Array.isArray(errData.message)
        ? errData.message[0]
        : errData.message;

      setErrorMsg(message || "Username atau password staf salah.");
    } catch {
      // Fallback jika server backend belum dinyalakan saat demo Progres 1
      router.push("/admin/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md rounded-3xl border border-[#D7A86E]/50 bg-white p-2 shadow-lg">
      <CardHeader className="flex flex-col items-center space-y-3 pt-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D7A86E]/40 bg-[#3E2723] text-[#D7A86E] shadow-md">
          <Coffee className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <CardTitle className="font-serif text-2xl font-bold text-[#2B1613]">
            SweetTable Staff Portal
          </CardTitle>
          <CardDescription className="text-sm text-[#5B403C]">
            Masuk untuk mengelola pesanan meja, dapur, dan katalog bakery
          </CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {errorMsg && (
            <div className="rounded-xl bg-[#FEE2E2] p-3 text-xs font-semibold text-[#991B1B]">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1.5">
            <Label
              htmlFor="staff-username"
              className="text-xs font-bold text-[#2B1613]"
            >
              Username Staf
            </Label>
            <div className="relative flex items-center">
              <User className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8F706A]" />
              <Input
                id="staff-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username staf"
                className="rounded-xl border-[#E3D8D0] bg-[#FDFBF7] py-5 pl-10 text-sm text-[#2B1613] focus-visible:ring-[#D7A86E]"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="staff-password"
              className="text-xs font-bold text-[#2B1613]"
            >
              Password
            </Label>
            <div className="relative flex items-center">
              <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8F706A]" />
              <Input
                id="staff-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="rounded-xl border-[#E3D8D0] bg-[#FDFBF7] py-5 pl-10 pr-10 text-sm text-[#2B1613] focus-visible:ring-[#D7A86E]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password"
                className="absolute right-3.5 text-[#8F706A] hover:text-[#2B1613] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#3E2723] py-6 text-sm font-bold text-[#FDFBF7] shadow-sm hover:bg-[#5D4037] cursor-pointer"
          >
            {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
          </Button>
        </CardContent>

        <CardFooter className="flex items-center justify-center gap-1.5 border-t border-[#E3D8D0] pt-4 pb-6 text-center">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#8F706A]" />
          <p className="text-xs text-[#5B403C]">
            Area Terbatas Khusus Kasir, Koki &amp; Admin SweetTable
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}