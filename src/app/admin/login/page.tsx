"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock, LogIn } from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace("/admin");
      }
    });
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError(
        "Konfigurasi Supabase belum terhubung. Periksa .env.local dan restart server."
      );
      return;
    }

    if (!email.trim() || !password) {
      setError("Mohon isi email dan password admin.");
      return;
    }

    setLoading(true);
    const { error: signInErr } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInErr) {
      setError(
        signInErr.message === "Invalid login credentials"
          ? "Email atau password salah. Pastikan akun admin sudah terdaftar di Supabase Auth."
          : signInErr.message
      );
      setLoading(false);
      return;
    }

    router.replace("/admin");
  };

  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12 dark:bg-[#0C0720]">
      <div className="w-full max-w-md rounded-sm border border-slate-200 border-t-4 border-t-[#19113B] bg-white p-7 shadow-sm dark:border-white/10 dark:border-t-[#F7C325] dark:bg-[#150E32] sm:p-8">
        <div className="mb-6 text-center">
          <img
            src="/logo-komedia.png"
            alt="KOMEDIA"
            className="mx-auto block h-9 w-auto object-contain dark:hidden"
          />
          <img
            src="/logo-komedia-dark.png"
            alt="KOMEDIA"
            className="mx-auto hidden h-9 w-auto object-contain dark:block"
          />
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-sm bg-[#19113B]/8 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#19113B] dark:bg-[#F7C325]/15 dark:text-[#F7C325]">
            <Lock className="h-3 w-3" />
            Akses Terbatas Redaksi
          </div>
          <h1 className="mt-2.5 text-xl font-extrabold text-[#19113B] dark:text-white">
            Login Admin KOMEDIA
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-white/60">
            Masuk menggunakan akun email &amp; password Supabase Auth.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
            >
              Email Admin
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@komedia.id"
              className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#19113B] placeholder:text-slate-400 focus:border-[#19113B] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-[#1F1647] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#F7C325]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/75"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3.5 py-2.5 pr-10 text-sm text-[#19113B] placeholder:text-slate-400 focus:border-[#19113B] focus:bg-white focus:outline-none dark:border-white/20 dark:bg-[#1F1647] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#F7C325]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Lihat password"
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#19113B] dark:hover:text-[#F7C325]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-sm border-l-4 border-[#E53E3E] bg-[#E53E3E]/10 px-3.5 py-2.5 text-xs font-semibold text-[#c53030] dark:text-[#ff9c9c]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#19113B] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#5338F5] disabled:opacity-60 dark:bg-[#F7C325] dark:text-[#19113B] dark:hover:bg-white"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Memproses..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-4 text-center dark:border-white/10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-[#19113B] dark:text-white/60 dark:hover:text-[#F7C325]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Portal Berita
          </Link>
        </div>
      </div>
    </div>
  );
}
