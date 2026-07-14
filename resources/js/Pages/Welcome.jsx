import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth, totalAlumni, lowongans }) {
    return (
        <>
            <Head title="Portal Alumni UNUHA">
                {/* Favicon custom bertema alumni (topi wisuda) menggantikan logo Laravel */}
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23065f46'/%3E%3Cpath d='M32 16 L54 25 L32 34 L10 25 Z' fill='%23FBBF24'/%3E%3Cpath d='M20 29 V41 C20 44 25 47 32 47 C39 47 44 44 44 41 V29 L32 34 Z' fill='%23ECFDF5'/%3E%3Cline x1='54' y1='25' x2='54' y2='38' stroke='%23FBBF24' stroke-width='2'/%3E%3Ccircle cx='54' cy='39' r='2' fill='%23FBBF24'/%3E%3C/svg%3E"
                />
            </Head>

            <div
                className="min-h-screen text-slate-800 font-sans relative"
                style={{
                    backgroundColor: '#f6f7f5',
                    backgroundImage: `
                        radial-gradient(circle at 6% 6%, rgba(6, 78, 59, 0.14) 0%, transparent 32%),
                        radial-gradient(circle at 96% 12%, rgba(251, 191, 36, 0.16) 0%, transparent 32%),
                        radial-gradient(circle at 15% 60%, rgba(6, 95, 70, 0.08) 0%, transparent 38%),
                        radial-gradient(circle at 90% 75%, rgba(251, 191, 36, 0.10) 0%, transparent 35%),
                        radial-gradient(circle at 50% 100%, rgba(6, 78, 59, 0.10) 0%, transparent 45%),
                        linear-gradient(180deg, #f8faf8 0%, #f3f6f2 50%, #f8f5ee 100%)
                    `,
                }}
            >
                {/* Tekstur titik halus di seluruh halaman - kesan kertas/kain premium */}
                <div
                    className="pointer-events-none fixed inset-0 opacity-[0.35] -z-10"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(6,78,59,0.08) 1px, transparent 0)',
                        backgroundSize: '24px 24px',
                    }}
                />

                {/* ================= NAVBAR ================= */}
                <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-emerald-900/10">
                    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <svg width="30" height="30" viewBox="0 0 64 64" className="shrink-0">
                                <circle cx="32" cy="32" r="32" fill="#065f46" />
                                <path d="M32 16 L54 25 L32 34 L10 25 Z" fill="#FBBF24" />
                                <path d="M20 29 V41 C20 44 25 47 32 47 C39 47 44 44 44 41 V29 L32 34 Z" fill="#ECFDF5" />
                            </svg>
                            <span className="text-lg font-bold tracking-tight text-emerald-950">
                                ALUMNI <span className="text-emerald-600">UNUHA</span>
                            </span>
                        </div>
                        <nav className="flex items-center gap-6">
                            <Link
                                href="/pendataan-alumni"
                                className="hidden sm:inline-flex items-center bg-white text-emerald-800 text-sm font-semibold px-5 py-2.5 rounded-lg border border-emerald-800/20 hover:bg-emerald-50 transition"
                            >
                                Isi Form Pendataan (Yudisium)
                            </Link>
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="text-sm text-slate-600 hover:text-emerald-700 font-medium transition"
                                >
                                    Dashboard Saya
                                </Link>
                            ) : (
                                <Link
                                    href={route('login')}
                                    className="bg-gradient-to-r from-emerald-700 to-emerald-900 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm shadow-emerald-900/20 hover:shadow-md hover:shadow-emerald-900/30 transition"
                                >
                                    Login Sistem
                                </Link>
                            )}
                        </nav>
                    </div>
                    <div className="h-1 bg-gradient-to-r from-emerald-800 via-emerald-500 to-amber-400" />
                </header>

                {/* ================= HERO (MEGAH & MEWAH) ================= */}
                <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800">
                    {/* Pola titik halus ala tekstur kain/kertas mewah */}
                    <div
                        className="absolute inset-0 opacity-[0.06]"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                            backgroundSize: '28px 28px',
                        }}
                    />

                    {/* Garis diagonal emas tipis, kesan elegan seperti motif batik/ukiran */}
                    <div
                        className="absolute inset-0 opacity-[0.05]"
                        style={{
                            backgroundImage:
                                'repeating-linear-gradient(135deg, #FBBF24 0px, #FBBF24 1px, transparent 1px, transparent 90px)',
                        }}
                    />

                    {/* Vignette lembut di tepi supaya fokus ke tengah, kesan studio foto mewah */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                'radial-gradient(ellipse at center, transparent 40%, rgba(2, 24, 18, 0.35) 100%)',
                        }}
                    />

                    <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-emerald-500/20 blur-3xl" />
                    <div className="absolute -bottom-32 -left-20 w-[24rem] h-[24rem] rounded-full bg-amber-400/15 blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-emerald-400/5 blur-3xl" />

                    {/* Aksen kilau emas tambahan di pojok kanan bawah */}
                    <div className="absolute bottom-0 right-0 w-[20rem] h-[20rem] rounded-full bg-amber-300/10 blur-3xl" />

                    {/* Garis bingkai tipis emas, kesan sertifikat/undangan resmi */}
                    <div className="pointer-events-none absolute inset-4 sm:inset-6 border border-amber-300/20 rounded-[2rem]" />

                    <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-28 text-center">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm shadow-[0_0_20px_rgba(251,191,36,0.15)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                            Portal Resmi Universitas Nurul Huda
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5 tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
                            Selamat Datang di Portal Publik
                            <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-white bg-clip-text text-transparent">
                                {' '}Sistem Alumni Universitas Nurul Huda
                            </span>
                        </h1>
                        <p className="text-base md:text-lg text-emerald-100/80 max-w-2xl mx-auto">
                            Pusat informasi karir, pelacakan lulusan, dan berita seputar kampus
                            Universitas Nurul Huda.
                        </p>

                        {/* Divider ornamen emas kecil di bawah teks, kesan formal/mewah */}
                        <div className="flex items-center justify-center gap-3 mt-8">
                            <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/60" />
                            <span className="w-1.5 h-1.5 rotate-45 bg-amber-300/80" />
                            <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/60" />
                        </div>
                    </div>

                    {/* Lengkungan transisi halus menuju konten putih di bawahnya */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/0 via-transparent to-transparent" />
                </section>

                {/* ================= KONTEN UTAMA ================= */}
                <main className="max-w-5xl mx-auto px-6 relative">
                    {/* Dekorasi latar belakang lembut di balik konten - hanya aksen, tidak mengganggu keterbacaan */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
                        <div className="absolute top-24 -left-24 w-[24rem] h-[24rem] rounded-full bg-emerald-200/40 blur-3xl" />
                        <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-amber-200/45 blur-3xl" />
                        <div className="absolute bottom-0 left-1/3 w-[22rem] h-[22rem] rounded-full bg-emerald-100/60 blur-3xl" />
                        <div className="absolute top-2/3 right-1/4 w-[18rem] h-[18rem] rounded-full bg-amber-100/50 blur-3xl" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 -mt-14 relative z-10">
                        {/* Box Informasi Statistik */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-emerald-950/10 border border-emerald-900/5 flex flex-col justify-center items-center text-center hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-emerald-950/10 transition relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-400" />
                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-emerald-50" />
                            <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-amber-50" />
                            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center mb-5 shadow-lg shadow-emerald-900/25 ring-4 ring-amber-100/70">
                                <span className="text-2xl">👥</span>
                            </div>
                            <h2 className="relative text-xs font-bold text-emerald-700/70 uppercase tracking-[0.2em] mb-2">
                                Total Alumni Terdata
                            </h2>
                            <div className="relative text-6xl md:text-7xl font-black bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 bg-clip-text text-transparent mb-1 tabular-nums">
                                {totalAlumni || 0}
                            </div>
                            <span className="relative h-px w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-3" />
                            <p className="relative text-sm text-slate-500 leading-relaxed max-w-xs">
                                Alumni kami telah tersebar dan terserap di berbagai sektor dunia
                                kerja dan instansi.
                            </p>
                        </div>

                        {/* Box Informasi Kampus (Sesuai Request Bu Ratih) */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-emerald-950/10 border border-emerald-900/5 relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-emerald-500 to-emerald-600" />
                            <h2 className="text-lg font-bold text-emerald-950 mb-6 flex items-center gap-2 tracking-tight">
                                Seputar Kampus
                                <span className="h-px flex-1 bg-gradient-to-r from-emerald-900/15 to-transparent" />
                            </h2>
                            <ul className="space-y-5">
                                <li className="flex items-start gap-4 group p-3 -m-3 rounded-xl hover:bg-emerald-50/60 transition-colors">
                                    <span className="shrink-0 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-600 border border-amber-200/60 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:shadow-md transition">
                                        🎓
                                    </span>
                                    <div>
                                        <strong className="block text-sm text-emerald-950 mb-0.5">
                                            Penerimaan Mahasiswa Baru (PMB)
                                        </strong>
                                        <span className="text-sm text-slate-500 leading-relaxed">
                                            Mari bergabung menjadi bagian dari kampus besar UNUHA.{' '}
                                            <a href="https://sisfo.unuha.ac.id" className="text-emerald-700 font-semibold underline decoration-emerald-300 underline-offset-2">
                                                Klik di sini
                                            </a>
                                        </span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 group p-3 -m-3 rounded-xl hover:bg-emerald-50/60 transition-colors">
                                    <span className="shrink-0 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-700 border border-emerald-200/60 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:shadow-md transition">
                                        💻
                                    </span>
                                    <div>
                                        <strong className="block text-sm text-emerald-950 mb-0.5">
                                            Fakultas Informatika
                                        </strong>
                                        <span className="text-sm text-slate-500 leading-relaxed">
                                            Ikuti keseruan Lomba Informatika CUP yang diadakan
                                            secara rutin untuk mengasah bakat mahasiswa.
                                        </span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 group p-3 -m-3 rounded-xl hover:bg-emerald-50/60 transition-colors">
                                    <span className="shrink-0 bg-gradient-to-br from-amber-50 to-amber-100 text-amber-600 border border-amber-200/60 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:shadow-md transition">
                                        🏢
                                    </span>
                                    <div>
                                        <strong className="block text-sm text-emerald-950 mb-0.5">
                                            Informasi Karir & Lowongan
                                        </strong>
                                        <span className="text-sm text-slate-500 leading-relaxed">
                                            Bagi para alumni, silakan login ke dalam sistem untuk
                                            melihat atau membagikan lowongan pekerjaan.
                                        </span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Section Informasi Karir & Lowongan Terbaru (Sudah Digabung) */}
                    <div className="mt-16 pb-20 relative z-10">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="w-2 h-8 rounded-full bg-gradient-to-b from-emerald-500 to-amber-400" />
                            <h3 className="text-xl font-bold text-emerald-950 whitespace-nowrap tracking-tight">
                                Informasi Karir & Lowongan Terbaru
                            </h3>
                            <span className="h-px flex-1 bg-gradient-to-r from-emerald-900/15 to-transparent" />
                        </div>

                        {lowongans && lowongans.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {lowongans.map((kerja) => (
                                    <div
                                        key={kerja.id}
                                        className="group relative p-6 pl-7 border border-emerald-900/10 rounded-2xl bg-white shadow-md shadow-emerald-950/5 hover:border-emerald-600/30 hover:shadow-xl hover:shadow-emerald-950/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                                    >
                                        {/* Aksen bar warna di kiri kartu */}
                                        <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-emerald-600 via-emerald-500 to-amber-400" />

                                        {/* Watermark ikon besar transparan di pojok, kesan premium */}
                                        <div className="absolute -bottom-4 -right-2 text-7xl opacity-[0.05] select-none pointer-events-none">
                                            💼
                                        </div>

                                        <div className="relative flex items-start justify-between gap-3 mb-2">
                                            <h4 className="text-lg font-bold text-emerald-900 group-hover:text-emerald-950 transition tracking-tight">
                                                {kerja.posisi}
                                            </h4>
                                            <span className="shrink-0 inline-block bg-gradient-to-br from-amber-100 to-amber-200 text-amber-800 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full border border-amber-300/50 shadow-sm">
                                                {kerja.tipe_pekerjaan}
                                            </span>
                                        </div>
                                        <p className="relative text-slate-700 font-semibold mb-3 flex items-center gap-1.5">
                                            <span className="text-emerald-700">{kerja.perusahaan}</span>
                                            <span className="text-slate-300">·</span>
                                            <span className="text-slate-400 font-normal">{kerja.lokasi}</span>
                                        </p>
                                        <p className="relative text-slate-500 text-sm line-clamp-3 leading-relaxed">
                                            {kerja.deskripsi}
                                        </p>
                                        <div className="relative mt-5 pt-4 border-t border-dashed border-emerald-900/10 text-xs text-slate-500 flex justify-between items-center">
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                Kontak Hubungi:{' '}
                                                <span className="font-bold text-emerald-800" style={{ fontFamily: "'IBM Plex Mono', ui-monospace, monospace" }}>
                                                    {kerja.kontak}
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-emerald-50/60 border border-dashed border-emerald-900/15 rounded-2xl p-10 text-center text-slate-500 italic">
                                Belum ada lowongan pekerjaan yang dibagikan saat ini.
                            </div>
                        )}
                    </div>
                </main>

                {/* ================= FOOTER ================= */}
                <footer className="relative border-t border-emerald-900/10 bg-gradient-to-b from-emerald-50/50 to-emerald-50 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
                    <div className="max-w-5xl mx-auto px-6 py-8 text-center text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} Universitas Nurul Huda — Sistem Informasi Alumni
                    </div>
                </footer>
            </div>
        </>
    );
}