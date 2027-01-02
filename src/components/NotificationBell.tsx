"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bell, BellRing, Check, ExternalLink } from "lucide-react";
import { getCategoryMeta, type CategorySlug } from "@/lib/categories";
import { SafeImage } from "./SafeImage";

export interface LatestArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  date: string;
  publishedAt: string;
  imageUrl: string;
  imageAlt: string;
  reporter: string;
  tags: string[];
}

const NOTIF_ENABLED_KEY = "komedia-browser-notif-enabled";
const LAST_SEEN_KEY = "komedia-notif-last-seen-at";
const LAST_PUSHED_KEY = "komedia-notif-last-pushed-slug";
const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

function formatRelativeTime(iso: string): string {
  const ts = new Date(iso).getTime();
  if (Number.isNaN(ts)) return iso;
  const diffMs = Date.now() - ts;
  if (diffMs < 0) return "Baru saja";
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Baru saja";
  if (mins < 60) return `${mins} mnt lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hari lalu`;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function isWithin48Hours(iso: string): boolean {
  const ts = new Date(iso).getTime();
  if (Number.isNaN(ts)) return false;
  const diff = Date.now() - ts;
  return diff >= -60_000 && diff <= FORTY_EIGHT_HOURS_MS;
}

interface NotificationBellProps {
  articles: LatestArticleSummary[];
  onRefresh?: () => Promise<LatestArticleSummary[]>;
}

export function NotificationBell({
  articles,
  onRefresh,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const [notifSupported, setNotifSupported] = useState(false);
  const [permission, setPermission] =
    useState<NotificationPermission>("default");
  const [enabled, setEnabled] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [tapKey, setTapKey] = useState(0);
  const [lastSeenAt, setLastSeenAt] = useState<number>(0);

  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supported = typeof window !== "undefined" && "Notification" in window;
    setNotifSupported(supported);
    if (supported) {
      setPermission(window.Notification.permission);
    }

    try {
      const savedEnabled = window.localStorage.getItem(NOTIF_ENABLED_KEY);
      if (supported && window.Notification.permission === "granted" && savedEnabled === "true") {
        setEnabled(true);
      }
      const savedSeen = Number(window.localStorage.getItem(LAST_SEEN_KEY) ?? "0");
      if (Number.isFinite(savedSeen) && savedSeen > 0) {
        setLastSeenAt(savedSeen);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const recent48h = useMemo(
    () => articles.filter((a) => isWithin48Hours(a.publishedAt)),
    [articles]
  );

  const latestTs = useMemo(() => {
    if (articles.length === 0) return 0;
    const t = new Date(articles[0].publishedAt).getTime();
    return Number.isNaN(t) ? 0 : t;
  }, [articles]);

  // Tampilkan titik kuning (#F9B825) saat ada artikel baru dalam 48 jam terakhir
  // yang belum ditandai terbaca pada sesi terbaru.
  const hasUnreadDot = recent48h.length > 0 && latestTs > lastSeenAt;

  const fireBrowserNotification = useCallback((article: LatestArticleSummary) => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (window.Notification.permission !== "granted") return;

    try {
      const notif = new window.Notification(`Liputan Baru KOMEDIA`, {
        body: article.title,
        icon: "/logo-komedia.jpg",
        tag: `komedia-${article.slug}`,
      });
      notif.onclick = () => {
        window.focus();
        window.location.href = `/berita/${article.slug}`;
        notif.close();
      };
    } catch {
      // Ignore environments where constructor is restricted
    }
  }, []);

  // Cek otomatis artikel baru setiap 3 menit saat tab aktif (gratis, tanpa service push berbayar)
  useEffect(() => {
    if (!enabled || !notifSupported || permission !== "granted" || !onRefresh) {
      return;
    }

    const checkForNewArticle = async () => {
      const latestList = await onRefresh();
      const newest = latestList[0];
      if (!newest) return;

      const newestTime = new Date(newest.publishedAt).getTime();
      if (Number.isNaN(newestTime)) return;

      try {
        const lastPushedSlug = window.localStorage.getItem(LAST_PUSHED_KEY);
        const storedSeen = Number(window.localStorage.getItem(LAST_SEEN_KEY) ?? "0");
        if (
          isWithin48Hours(newest.publishedAt) &&
          newest.slug !== lastPushedSlug &&
          newestTime > storedSeen
        ) {
          fireBrowserNotification(newest);
          window.localStorage.setItem(LAST_PUSHED_KEY, newest.slug);
        }
      } catch {
        // Ignore storage errors
      }
    };

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void checkForNewArticle();
      }
    }, 180_000);

    return () => window.clearInterval(interval);
  }, [enabled, notifSupported, permission, onRefresh, fireBrowserNotification]);

  const handleToggleOpen = () => {
    setTapKey((k) => k + 1);
    const nextOpen = !open;
    setOpen(nextOpen);
    setFeedback("");

    if (nextOpen && latestTs > 0) {
      // Tandai daftar liputan terbaru sudah dilihat setelah dibuka (dot hilang hanya jika klik)
      // Simpan hanya timestamp saat ini jika pengguna membuka panel
      try {
        window.localStorage.setItem(LAST_SEEN_KEY, String(latestTs));
      } catch {
        // Ignore
      }
      setLastSeenAt(latestTs);
    }
  };

  const handleEnableBrowserNotif = async () => {
    setFeedback("");
    if (!notifSupported) {
      setFeedback("Browser ini belum mendukung notifikasi desktop/web.");
      return;
    }

    if (permission === "granted" && enabled) {
      setEnabled(false);
      try {
        window.localStorage.setItem(NOTIF_ENABLED_KEY, "false");
      } catch {
        // Ignore
      }
      setFeedback("Notifikasi browser dinonaktifkan.");
      return;
    }

    try {
      const result = await window.Notification.requestPermission();
      setPermission(result);

      if (result === "granted") {
        setEnabled(true);
        try {
          window.localStorage.setItem(NOTIF_ENABLED_KEY, "true");
          if (articles[0]) {
            window.localStorage.setItem(LAST_PUSHED_KEY, articles[0].slug);
          }
        } catch {
          // Ignore
        }
        setFeedback("Notifikasi aktif! Anda akan diberi tahu saat ada artikel baru.");
        if (articles[0]) {
          new window.Notification("Notifikasi KOMEDIA Aktif!", {
            body: `Liputan terbaru: ${articles[0].title}`,
            icon: "/logo-komedia.jpg",
          });
        }
      } else if (result === "denied") {
        setEnabled(false);
        setFeedback("Izin notifikasi ditolak. Aktifkan melalui pengaturan situs di browser.");
      }
    } catch {
      setFeedback("Tidak dapat meminta izin notifikasi di perangkat ini.");
    }
  };

  const previewArticles = articles.slice(0, 5);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-label="Notifikasi artikel terbaru"
        aria-expanded={open}
        title="Notifikasi liputan terbaru"
        className={`tactile-icon relative inline-flex h-9 w-9 items-center justify-center rounded-[2px] border-2 ${
          open
            ? "border-[#1C193F] bg-[#1C193F] text-[#F9B825] dark:border-[#F9B825] dark:bg-[#F9B825] dark:text-[#1C193F]"
            : "border-[#1C193F] bg-transparent text-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825]/60 dark:text-[#F9B825] dark:hover:border-[#F9B825] dark:hover:bg-[#F9B825] dark:hover:text-[#1C193F]"
        }`}
      >
        <span key={tapKey} className="inline-flex animate-icon-tap">
          {enabled ? (
            <BellRing className="h-4 w-4" strokeWidth={2.3} />
          ) : (
            <Bell className="h-4 w-4" strokeWidth={2.3} />
          )}
        </span>

        {/* Lencana titik kuning (#F9B825) saat ada artikel baru dalam 48 jam terakhir */}
        {hasUnreadDot && (
          <span
            aria-label="Ada artikel baru dalam 48 jam terakhir"
            className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F9B825] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-[1.5px] border-[#1C193F] bg-[#F9B825]" />
          </span>
        )}
      </button>

      {open && (
        <div className="animate-dropdown-in absolute right-0 top-full z-50 mt-2 w-[310px] overflow-hidden rounded-[2px] border-2 border-[#1C193F] bg-[#FFFDF5] shadow-[6px_6px_0px_#1C193F] dark:border-[#F9B825] dark:bg-[#161333] dark:shadow-[6px_6px_0px_rgba(249,184,37,0.3)] sm:w-[356px]">
          {/* Panel Header */}
          <div className="flex items-center justify-between border-b-2 border-[#1C193F] bg-[#1C193F] px-4 py-2.5 text-white dark:border-[#F9B825]/40">
            <span className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#F9B825]">
              <Bell className="h-3.5 w-3.5" strokeWidth={2.5} />
              Liputan Terbaru
            </span>
            <span className="text-[10px] font-bold text-white/75 tabular-nums">
              {recent48h.length > 0
                ? `${recent48h.length} baru (48 jam)`
                : `${previewArticles.length} artikel`}
            </span>
          </div>

          {/* Latest Articles List */}
          {previewArticles.length === 0 ? (
            <div className="px-4 py-8 text-center font-serif text-sm italic text-[#1C193F]/65 dark:text-white/65">
              Belum ada liputan terbaru.
            </div>
          ) : (
            <ul className="max-h-72 divide-y divide-[#1C193F]/12 overflow-y-auto dark:divide-white/10">
              {previewArticles.map((item) => {
                const meta = getCategoryMeta(item.category);
                const isNew = isWithin48Hours(item.publishedAt);
                return (
                  <li key={item.slug}>
                    <Link
                      href={`/berita/${item.slug}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#F9B825]/15 dark:hover:bg-white/5"
                    >
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-[2px] border border-[#1C193F]/20 bg-slate-100 dark:border-white/15">
                        <SafeImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[9.5px] font-extrabold uppercase tracking-[0.1em] ${meta.textClass}`}
                          >
                            {meta.shortName}
                          </span>
                          {isNew && (
                            <span className="rounded-[2px] bg-[#F9B825] px-1 py-px text-[8.5px] font-extrabold uppercase tracking-wider text-[#1C193F]">
                              Baru
                            </span>
                          )}
                          <span className="ml-auto shrink-0 text-[10px] font-medium text-[#1C193F]/50 dark:text-white/50">
                            {formatRelativeTime(item.publishedAt)}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-2 font-serif text-[12.5px] font-bold leading-snug text-[#1C193F] transition-colors group-hover:text-[#B45309] dark:text-white dark:group-hover:text-[#F9B825]">
                          {item.title}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Browser Notification CTA Footer */}
          <div className="border-t-2 border-[#1C193F]/15 bg-[#FAFAFA] p-3.5 dark:border-white/10 dark:bg-[#12102B]">
            <button
              type="button"
              onClick={() => void handleEnableBrowserNotif()}
              className={`tactile-btn flex w-full items-center justify-center gap-2 rounded-[2px] border-2 px-3 py-2 text-[11px] font-extrabold uppercase tracking-[0.07em] ${
                enabled
                  ? "border-[#0F766E] bg-[#0F766E]/12 text-[#0F766E] hover:bg-[#0F766E]/20 dark:border-[#5EEAD4]/60 dark:text-[#5EEAD4]"
                  : "border-[#1C193F] bg-[#F9B825] text-[#1C193F] hover:bg-[#1C193F] hover:text-[#F9B825] dark:border-[#F9B825]"
              }`}
            >
              {enabled ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
                  <span>Notifikasi Browser Aktif (Klik Matikan)</span>
                </>
              ) : (
                <>
                  <BellRing className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                  <span>Aktifkan Notifikasi Browser</span>
                </>
              )}
            </button>

            {feedback && (
              <p className="mt-2 text-center text-[10.5px] font-semibold leading-snug text-[#1C193F]/75 dark:text-white/75">
                {feedback}
              </p>
            )}

            <div className="mt-2.5 flex items-center justify-between text-[10.5px]">
              <span className="text-[#1C193F]/55 dark:text-white/50">
                Alert otomatis gratis di HP/laptop
              </span>
              <Link
                href="/#berita-terbaru"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-extrabold text-[#1C193F] hover:text-[#B45309] dark:text-[#F9B825]"
              >
                Semua Berita
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
