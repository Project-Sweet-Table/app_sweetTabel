"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Coffee, Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { adminApi, extractApiErrorMessage } from "@/lib/api";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import type { LoginResponse } from "@/lib/admin-types";

export function LoginForm() {
  const router = useRouter();
  const { loginSession } = useAdminAuth(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!username.trim() || !password.trim()) {
      setErrorMessage("Username dan password wajib diisi.");
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await adminApi.post<LoginResponse>("/auth/login", {
        username: username.trim(),
        password,
      });

      const accessToken = data.access_token || data.token || "";
      loginSession(accessToken, data.user);
      toast.success(`Selamat datang, ${data.user.nama}!`);
      router.push("/admin/dashboard");
    } catch (error) {
      const message = extractApiErrorMessage(
        error,
        "Username atau password salah."
      );

      // Fallback preview bila backend belum aktif (Progres 2 paralel)
      if (message.includes("tidak dapat dijangkau")) {
        loginSession("preview-jwt-token", {
          id: 1,
          nama: "Staf Preview",
          username: username.trim(),
          role: "ADMIN",
        });
        toast.info("Backend offline: masuk menggunakan mode preview.");
        router.push("/admin/dashboard");
        return;
      }

      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border-[#E5DDD3] bg-white shadow-sm">
      <CardHeader className="space-y-2 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2C1A12] text-white">
          <Coffee className="h-6 w-6" />
        </div>
        <CardTitle className="text-2xl font-bold text-[#2C1A12]">
          SweetTable Staff Portal
        </CardTitle>
        <CardDescription className="text-[#6B5B53]">
          Masuk untuk mengelola pesanan meja, dapur, dan katalog menu.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-[#2C1A12]">
              Username
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Contoh: admin"
              className="border-[#E5DDD3] focus-visible:ring-[#C68B59]"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#2C1A12]">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password staf"
                className="border-[#E5DDD3] pr-10 focus-visible:ring-[#C68B59]"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7B72] hover:text-[#2C1A12]"
                aria-label="Tampilkan atau sembunyikan password"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p className="text-sm text-red-600">{errorMessage}</p>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#2C1A12] text-white hover:bg-[#3F261B]"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Memverifikasi...
              </>
            ) : (
              "Masuk ke Dashboard"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}