import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded-sm bg-[#E53E3E] px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white">
        404 · Halaman Tidak Ditemukan
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#19113B] dark:text-white sm:text-4xl">
        Berita yang kamu cari belum tersedia.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/65">
        Mungkin tautannya sudah berubah atau artikel sedang diperbarui oleh tim
        redaksi KOMEDIA.
      </p>
      <Link
        href="/"
        className="mt-7 rounded-sm bg-[#19113B] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#5338F5] dark:bg-[#F7C325] dark:text-[#19113B]"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
