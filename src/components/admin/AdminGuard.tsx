"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, LogOut, ShieldCheck } from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [checking, setChecking] = useState(!isLoginPage);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [configMissing, setConfigMissing] = useState(false);

  useEffect(() => {
    if (isLoginPage) {
      setChecking(false);
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setConfigMissing(true);
      setChecking(false);
      return;
    }

    let mounted = true;

    const verifySession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!mounted) return;

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      setUserEmail(session.user.email ?? "Admin Redaksi");
      setChecking(false);
    };

    void verifySession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      if (!session) {
        setUserEmail(null);
        router.replace("/admin/login");
      } else {
        setUserEmail(session.user.email ?? "Admin Redaksi");
        setChecking(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.replace("/admin/login");
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checking) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="h-8 w-8 animate-spin rounded-sm border-2 border-[#1C193F] border-t-[#F9B825] dark:border-white/20 dark:border-t-[#F9B825]" />
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-white/60">
          Memverifikasi sesi admin...
        </p>
      </div>
    );
  }

  if (configMissing) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <div className="rounded-sm border-t-4 border-[#E53E3E] bg-white p-8 shadow-sm border border-slate-200 dark:bg-[#161333] dark:border-white/10">
          <h1 className="text-xl font-extrabold text-[#1C193F] dark:text-white">
            Konfigurasi Supabase Belum Lengkap
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/75">
            Pastikan <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> sudah terisi di file{" "}
            <code>.env.local</code>, lalu restart server Next.js.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] bg-[#F8FAFC] dark:bg-[#0E0C22]">
      {/* Dedicated Admin Sub-header */}
      <div className="border-b border-slate-200 bg-white dark:border-white/10 dark:bg-[#161333]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-sm bg-[#1C193F] px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#F9B825]"
            >
              <img
                src="/logo-komedia.jpg"
                alt="KOMEDIA"
                className="h-5 w-5 rounded-sm object-cover"
              />
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Redaksi
            </Link>
            <span className="hidden h-4 w-px bg-slate-300 dark:bg-white/15 sm:inline-block" />
            <span className="hidden text-xs font-medium text-slate-600 dark:text-white/70 sm:inline">
              Login sebagai:{" "}
              <strong className="text-[#1C193F] dark:text-white">
                {userEmail}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#1C193F] transition hover:border-[#1C193F] dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-[#F9B825]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Lihat Portal
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#E53E3E] bg-[#E53E3E] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#c53030]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
