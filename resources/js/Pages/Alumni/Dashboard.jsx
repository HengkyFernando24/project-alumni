import { useCallback, useRef } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

/**
 * Design system for this page
 * ----------------------------------------------------------------
 * Palette   : emerald-950 #052e21 (ink), emerald-800 #065f46 (brand),
 *             emerald-600 #059669 (accent), gold #c9a227 (aksen premium)
 * Type      : Fraunces (judul) + Inter (UI/body)
 * Interaksi : setiap kartu punya efek "tilt" 3D ringan + sorotan cahaya
 *             yang mengikuti posisi kursor — dinonaktifkan otomatis jika
 *             pengguna mengaktifkan prefers-reduced-motion.
 * ----------------------------------------------------------------
 */

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Efek tilt 3D + sorotan cahaya yang mengikuti kursor. Dipasang via ref
// supaya update posisi langsung ke DOM (tanpa re-render) — tetap ringan
// walau mouse digerakkan cepat.
function useTiltSpotlight(maxTilt = 7) {
    const ref = useRef(null);

    const onMouseMove = useCallback((e) => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;

        el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        el.style.setProperty('--spot-x', `${px * 100}%`);
        el.style.setProperty('--spot-y', `${py * 100}%`);
        el.style.setProperty('--spot-opacity', '1');
    }, [maxTilt]);

    const onMouseLeave = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        el.style.transform = '';
        el.style.setProperty('--spot-opacity', '0');
    }, []);

    return { ref, onMouseMove, onMouseLeave };
}

// Sorotan cahaya saja (tanpa tilt) — dipakai untuk elemen besar seperti banner.
function useSpotlight() {
    const ref = useRef(null);

    const onMouseMove = useCallback((e) => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;
        const rect = el.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--spot-x', `${px}%`);
        el.style.setProperty('--spot-y', `${py}%`);
        el.style.setProperty('--spot-opacity', '1');
    }, []);

    const onMouseLeave = useCallback(() => {
        ref.current?.style.setProperty('--spot-opacity', '0');
    }, []);

    return { ref, onMouseMove, onMouseLeave };
}

function MenuCard({ accent, cardBg, borderColor, iconBg, iconColor, icon, title, titleHoverClass, description, action, spotColor }) {
    const { ref, onMouseMove, onMouseLeave } = useTiltSpotlight();

    return (
        <div
            ref={ref}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className={`group relative overflow-hidden rounded-2xl border shadow-sm will-change-transform hover:shadow-xl hover:shadow-emerald-900/10 ${borderColor} ${cardBg}`}
            style={{ transition: 'transform 150ms ease-out, box-shadow 300ms ease' }}
        >
            {/* Sorotan cahaya mengikuti kursor */}
            <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    opacity: 'var(--spot-opacity, 0)',
                    background: `radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotColor}, transparent 60%)`,
                }}
            />

            {/* Garis aksen atas */}
            <div
                className="absolute top-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{ background: accent }}
            />

            <div className="relative p-7">
                <div
                    className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: iconBg, color: iconColor }}
                >
                    {icon}
                </div>
                <h4 className={`mb-2 font-serif text-xl font-bold text-slate-800 transition-colors ${titleHoverClass}`}>
                    {title}
                </h4>
                <p className="mb-6 text-sm leading-relaxed text-slate-500">{description}</p>
                {action}
            </div>
        </div>
    );
}

export default function Dashboard({ auth }) {
    const banner = useSpotlight();

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-serif text-2xl font-extrabold tracking-tight text-emerald-950">
                    Dashboard Alumni
                </h2>
            }
        >
            <Head title="Dashboard">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&family=Inter:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <style>{`
                .font-serif { font-family: 'Fraunces', 'Georgia', serif; }
                .font-ui { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @media (prefers-reduced-motion: no-preference) {
                    .seq-in { animation: fadeSlideUp .7s cubic-bezier(.16,1,.3,1) both; }
                }
            `}</style>

            <div
                className="relative min-h-screen overflow-hidden py-10 font-ui"
                style={{
                    background:
                        'radial-gradient(circle at 12% -6%, #eadfbf 0%, transparent 42%), radial-gradient(circle at 100% 0%, #d8ecdf 0%, transparent 38%), linear-gradient(175deg, #f4efe1 0%, #eef2ec 45%, #e9eee6 100%)',
                }}
            >
                {/* Motif bintang geometris halus, senada dengan halaman Profil Alumni & Bursa Karir */}
                <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="starPatternDash" width="56" height="56" patternUnits="userSpaceOnUse">
                            <path
                                d="M28 4 34 20 50 20 37 30 42 46 28 36 14 46 19 30 6 20 22 20Z"
                                fill="none"
                                stroke="#065f46"
                                strokeWidth="1"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#starPatternDash)" />
                </svg>

                {/* Pendar cahaya emas & emerald raksasa di latar, memberi kedalaman tanpa ramai */}
                <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-amber-300/25 blur-[110px]" />
                <div className="pointer-events-none absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-emerald-600/15 blur-[130px]" />
                <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-emerald-800/10 blur-[120px]" />

                {/* Garis emas tipis membelah bagian atas halaman, kesan "kop surat" resmi */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

                <div className="relative mx-auto max-w-7xl space-y-8 sm:px-6 lg:px-8">

                    {/* Banner Selamat Datang - Tema Premium Emerald + Emas */}
                    <div
                        ref={banner.ref}
                        onMouseMove={banner.onMouseMove}
                        onMouseLeave={banner.onMouseLeave}
                        className="seq-in group relative overflow-hidden rounded-3xl border-l-8 border-amber-400 bg-gradient-to-r from-emerald-800 to-emerald-950 p-8 shadow-lg shadow-emerald-950/20 ring-1 ring-amber-300/20"
                    >
                        {/* Aksen dekoratif statis */}
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-emerald-600 opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40" />
                        <div className="absolute bottom-0 right-32 h-32 w-32 rounded-full bg-amber-500 opacity-10 blur-2xl" />

                        {/* Sorotan cahaya mengikuti kursor */}
                        <div
                            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                            style={{
                                opacity: 'var(--spot-opacity, 0)',
                                background:
                                    'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(251,191,36,0.16), transparent 65%)',
                            }}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300/90">
                                    Ikatan Alumni · UNUHA
                                </span>
                                <h3 className="mt-3 font-serif text-3xl font-extrabold tracking-wide text-white">
                                    Selamat datang kembali, <span className="text-amber-400">{auth.user.name}</span>! 👋
                                </h3>
                                <p className="mt-3 max-w-2xl font-medium leading-relaxed text-emerald-100/90">
                                    Ini adalah pusat kendali akun alumni Anda. Jangan lupa untuk selalu memperbarui
                                    data karir Anda agar terhubung dengan kampus.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Grid Menu Utama */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {/* Menu 1: Pengisian Data Diri */}
                        <div className="seq-in" style={{ animationDelay: '80ms' }}>
                            <MenuCard
                                accent="#059669"
                                cardBg="bg-gradient-to-br from-emerald-50 via-emerald-50/60 to-white"
                                borderColor="border-emerald-100"
                                iconBg="#d1fae5"
                                iconColor="#047857"
                                spotColor="rgba(16,185,129,0.16)"
                                titleHoverClass="group-hover:text-emerald-900"
                                icon={
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-7 w-7">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                    </svg>
                                }
                                title="Profil & Data Diri"
                                description="Lengkapi informasi kontak, riwayat pendidikan, dan status pekerjaan Anda saat ini untuk pelacakan (Tracer Study)."
                                action={
                                    <Link
                                        href={route('profil.alumni')}
                                        className="inline-flex items-center rounded-lg bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-600 transition-colors hover:bg-emerald-100 hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                                    >
                                        Kelola Data Saya <span className="ml-1.5 transition-transform group-hover:translate-x-1">&rarr;</span>
                                    </Link>
                                }
                            />
                        </div>

                        {/* Menu 2: Lowongan Pekerjaan */}
                        <div className="seq-in" style={{ animationDelay: '160ms' }}>
                            <MenuCard
                                accent="#fbbf24"
                                cardBg="bg-gradient-to-br from-amber-50 via-amber-50/60 to-white"
                                borderColor="border-amber-100"
                                iconBg="#fef3c7"
                                iconColor="#b45309"
                                spotColor="rgba(245,158,11,0.18)"
                                titleHoverClass="group-hover:text-amber-700"
                                icon={
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-7 w-7">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
                                    </svg>
                                }
                                title="Bursa Karir"
                                description="Bagikan informasi lowongan pekerjaan dari tempat Anda bekerja saat ini untuk membantu adik tingkat/sesama alumni."
                                action={
                                    <Link
                                        href={route('lowongan.create')}
                                        className="inline-flex items-center rounded-lg bg-amber-50 px-4 py-2 text-sm font-bold text-amber-600 transition-colors hover:bg-amber-100 hover:text-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                                    >
                                        Posting Lowongan <span className="ml-1.5 transition-transform group-hover:translate-x-1">&rarr;</span>
                                    </Link>
                                }
                            />
                        </div>

                        {/* Menu 3: Status Verifikasi Akun */}
                        <div className="seq-in" style={{ animationDelay: '240ms' }}>
                            <MenuCard
                                accent="#047857"
                                cardBg="bg-gradient-to-br from-teal-50 via-teal-50/50 to-white"
                                borderColor="border-teal-100"
                                iconBg="#e6f9f4"
                                iconColor="#047857"
                                spotColor="rgba(4,120,87,0.14)"
                                titleHoverClass="group-hover:text-emerald-900"
                                icon={
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-7 w-7">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                                    </svg>
                                }
                                title="Status Akun"
                                description="Akun Anda telah terdaftar. Segala data yang Anda inputkan akan divalidasi oleh Administrator Kampus UNUHA."
                                action={
                                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/60 bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-700 shadow-sm">
                                        <svg className="h-4 w-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Akun Terverifikasi
                                    </span>
                                }
                            />
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}