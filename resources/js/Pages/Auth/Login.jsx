import { useEffect, useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status }) {
    // State untuk fitur tampilkan/sembunyikan password
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex bg-gray-50 font-sans">
            <Head title="Log in Sistem Alumni">
                {/* Favicon custom bertema alumni (topi wisuda) menggantikan logo Laravel */}
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23065f46'/%3E%3Cpath d='M32 16 L54 25 L32 34 L10 25 Z' fill='%23FBBF24'/%3E%3Cpath d='M20 29 V41 C20 44 25 47 32 47 C39 47 44 44 44 41 V29 L32 34 Z' fill='%23ECFDF5'/%3E%3Cline x1='54' y1='25' x2='54' y2='38' stroke='%23FBBF24' stroke-width='2'/%3E%3Ccircle cx='54' cy='39' r='2' fill='%23FBBF24'/%3E%3C/svg%3E"
                />
            </Head>

            {/* Kiri: Bagian Branding/Banner Kampus (Hanya tampil di layar besar) */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 items-center justify-center text-white p-12 relative overflow-hidden">
                {/* Efek Lingkaran Latar Belakang */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-60 transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transform translate-x-1/2 translate-y-1/2"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-emerald-400/5 blur-3xl"></div>

                {/* Tekstur titik halus */}
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                        backgroundSize: '28px 28px',
                    }}
                ></div>

                {/* Garis diagonal emas tipis, kesan elegan seperti ukiran/motif resmi */}
                <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(135deg, #FBBF24 0px, #FBBF24 1px, transparent 1px, transparent 90px)',
                    }}
                ></div>

                {/* Vignette lembut di tepi */}
                <div
                    className="absolute inset-0"
                    style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(2, 24, 18, 0.35) 100%)' }}
                ></div>

                {/* Bingkai tipis emas, kesan sertifikat/kartu resmi */}
                <div className="pointer-events-none absolute inset-6 border border-amber-300/20 rounded-[2rem]"></div>

                <div className="max-w-md text-center z-10 relative">
                    <div className="inline-flex items-center justify-center bg-white p-4 rounded-2xl mb-8 shadow-2xl shadow-emerald-950/40 ring-4 ring-amber-300/20">
                        <span className="text-4xl">🎓</span>
                    </div>
                    <h1 className="text-4xl font-extrabold mb-4 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                        Sistem Informasi Alumni UNUHA
                    </h1>

                    {/* Divider ornamen emas */}
                    <div className="flex items-center justify-center gap-3 mb-5">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-300/60" />
                        <span className="w-1.5 h-1.5 rotate-45 bg-amber-300/80" />
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-amber-300/60" />
                    </div>

                    <p className="text-lg text-emerald-100/80">
                        Pusat layanan pendataan lulusan, pembaruan karir, dan berbagi informasi lowongan pekerjaan antar jaringan alumni Universitas Nurul Huda.
                    </p>
                </div>
            </div>

            {/* Kanan: Bagian Form Login */}
            <div
                className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative overflow-hidden"
                style={{
                    backgroundColor: '#f6f8f6',
                    backgroundImage: `
                        radial-gradient(circle at 90% 5%, rgba(251, 191, 36, 0.14) 0%, transparent 32%),
                        radial-gradient(circle at 5% 95%, rgba(6, 78, 59, 0.10) 0%, transparent 38%),
                        linear-gradient(180deg, #f8faf8 0%, #f2f6f2 100%)
                    `,
                }}
            >
                {/* Dekorasi blur lembut di belakang kartu login */}
                <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
                    <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-amber-200/30 blur-3xl"></div>
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-emerald-200/30 blur-3xl"></div>
                </div>

                <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-emerald-950/10 border border-emerald-900/5 p-8 md:p-10 relative overflow-hidden z-10">
                    {/* Aksen bar gradient di atas kartu login */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-700 via-emerald-500 to-amber-400" />

                    <div className="mb-8">
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Akses Panel Administrasi
                        </span>
                        <h2 className="text-2xl font-bold text-emerald-950 mb-2 tracking-tight">Selamat Datang Kembali! 👋</h2>
                        <p className="text-slate-500 text-sm">Silakan masuk menggunakan Username dan Password Anda.</p>
                    </div>

                    {status && <div className="mb-4 font-medium text-sm text-emerald-600">{status}</div>}

                    <form onSubmit={submit} className="space-y-5">
                        {/* Input Username */}
                        <div>
                            <InputLabel htmlFor="name" value="Username" className="font-semibold" />
                            <TextInput
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                className="mt-1 block w-full bg-emerald-50/60 border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl shadow-sm"
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Masukkan username..."
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        {/* Input Password & Icon Mata */}
                        <div>
                            <InputLabel htmlFor="password" value="Password" className="font-semibold" />
                            <div className="relative mt-1">
                                <TextInput
                                    id="password"
                                    type={showPassword ? 'text' : 'password'} // Logika ubah tipe input
                                    name="password"
                                    value={data.password}
                                    className="block w-full bg-emerald-50/60 border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl pr-12 shadow-sm"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Masukkan kata sandi..."
                                />

                                {/* Tombol Icon Mata */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-emerald-700 transition-colors"
                                >
                                    {showPassword ? (
                                        // Icon Mata Terbuka
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        </svg>
                                    ) : (
                                        // Icon Mata Dicoret
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center justify-between mt-4">
                            <label className="flex items-center cursor-pointer">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="rounded border-emerald-200 text-emerald-700 focus:ring-emerald-500"
                                />
                                <span className="ms-2 text-sm text-slate-600">Ingat Saya</span>
                            </label>

                            <Link href="/" className="text-sm font-medium text-emerald-700 hover:text-emerald-800 hover:underline">
                                Kembali ke Beranda
                            </Link>
                        </div>

                        {/* Tombol Login */}
                        <div className="mt-8">
                            <PrimaryButton
                                className="w-full flex justify-center py-3 bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 hover:from-emerald-800 hover:to-emerald-950 rounded-xl shadow-md shadow-emerald-900/25 hover:shadow-lg hover:shadow-emerald-900/30 focus:ring-4 focus:ring-amber-400/30 transition-all"
                                disabled={processing}
                            >
                                {processing ? 'Memproses...' : 'Masuk ke Sistem'}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>

            {/* ================= POPUP "LOGIN SEDANG PROSES" ================= */}
            {/* Muncul otomatis mengikuti state `processing` bawaan useForm -- tidak menambah logika baru,
                hanya menampilkan overlay visual selama request login berjalan. */}
            {processing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xs overflow-hidden text-center relative">
                        {/* Garis aksen atas */}
                        <div className="h-1.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-400" />

                        <div className="p-8">
                            {/* Spinner bertema emerald & amber */}
                            <div className="relative mx-auto w-16 h-16 mb-5">
                                <div className="absolute inset-0 rounded-full border-4 border-emerald-100"></div>
                                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-emerald-700 border-r-amber-400 animate-spin"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-xl">
                                    🔐
                                </div>
                            </div>

                            <h3 className="text-base font-bold text-emerald-950 mb-1.5 tracking-tight">
                                Sedang Memproses Login
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Mohon tunggu sebentar, kami sedang memverifikasi akun Anda...
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}