import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import InputError from '@/Components/InputError';
import { useEffect, useState } from 'react';

/* ============================================================
   Ikon garis tipis bergaya "engraving" — selaras dengan halaman
   Profil Alumni, supaya identitas visual portal alumni konsisten.
   ============================================================ */
const FieldIcon = ({ path, className = '' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
         strokeLinecap="round" strokeLinejoin="round" className={`w-4 h-4 ${className}`}>
        <path d={path} />
    </svg>
);

const ICONS = {
    badge: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.5 7 22l5-3 5 3-1.2-8.5',
    building: 'M4 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16M4 21h16M12 21v-6h3a1 1 0 0 1 1 1v5M9 8h.01M9 11h.01M9 14h.01M6 8h.01M6 11h.01M6 14h.01',
    pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    clock: 'M12 8v4l3 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    scroll: 'M6 3h12a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2-3-2V5a2 2 0 0 1 2-2ZM8 8h8M8 12h8M8 16h5',
    mail: 'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z M3 6l9 7 9-7',
    megaphone: 'M3 11v2a2 2 0 0 0 2 2h1l3 6 2-1-2.5-5H12l8 4V6l-8 4H6a2 2 0 0 0-2 2ZM17 8v8',
    briefcase: 'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18',
};

export default function PostingLowongan({ auth }) {
    const [pesanSukses, setPesanSukses] = useState(false);

    // Memuat font Playfair Display (display/serif) & Inter (body) khusus untuk halaman ini,
    // selaras dengan tampilan Profil Alumni, tanpa mengubah font global aplikasi.
    useEffect(() => {
        const id = 'font-alumni-mewah';
        if (!document.getElementById(id)) {
            const link = document.createElement('link');
            link.id = id;
            link.rel = 'stylesheet';
            link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap';
            document.head.appendChild(link);
        }
    }, []);

    // Form data state awal kosong untuk input lowongan baru
    const { data, setData, post, processing, errors, reset } = useForm({
        posisi: '',
        perusahaan: '',
        lokasi: '',
        tipe_pekerjaan: 'Full-Time',
        deskripsi: '',
        kontak: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('lowongan.store'), {
            onSuccess: () => {
                setPesanSukses(true);
                reset(); // Reset form agar kosong kembali setelah berhasil post
                setTimeout(() => setPesanSukses(false), 4000);
            }
        });
    };

    const inputBase = "peer mt-1 block w-full rounded-lg border-stone-300/80 bg-[#fffdf7] pl-10 pr-3 py-2.5 text-[13.5px] text-stone-800 shadow-sm placeholder:text-stone-400 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/40 transition-colors";
    const selectBase = "peer mt-1 block w-full rounded-lg border-stone-300/80 bg-[#fffdf7] pl-10 pr-8 py-2.5 text-[13.5px] font-medium text-stone-800 shadow-sm focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/40 transition-colors appearance-none";

    const Field = ({ icon, children }) => (
        <div className="relative">
            <div className="pointer-events-none absolute left-3 top-[2.35rem] text-emerald-700/70 peer-focus:text-emerald-800 z-10">
                <FieldIcon path={icon} />
            </div>
            {children}
        </div>
    );

    const SectionHeading = ({ icon, eyebrow, title }) => (
        <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-emerald-800 to-[#0b4d3c] text-amber-300 shadow-inner ring-1 ring-amber-400/40 shrink-0">
                <FieldIcon path={icon} className="w-4.5 h-4.5" />
            </div>
            <div>
                <p className="text-[10px] font-bold tracking-[0.25em] text-amber-600 uppercase">{eyebrow}</p>
                <h4 className="font-serif text-base font-bold text-[#0b4d3c] -mt-0.5">{title}</h4>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-amber-300/70 via-stone-200 to-transparent ml-2" />
        </div>
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-bold leading-tight text-[#0b4d3c]" style={{ fontFamily: "'Playfair Display', serif" }}>Bursa Karir Alumni</h2>}
        >
            <Head title="Posting Lowongan Kerja" />

            <div
                className="relative py-12 min-h-[calc(100vh-64px)] overflow-hidden"
                style={{
                    fontFamily: "'Inter', sans-serif",
                    background: 'radial-gradient(circle at 20% 10%, #f4ecd8 0%, #ece2c8 35%, #e4d7b8 100%)',
                }}
            >
                {/* Motif bintang geometris halus sebagai latar, senada dengan Profil Alumni */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="starPatternLowongan" width="56" height="56" patternUnits="userSpaceOnUse">
                            <path d="M28 4 34 20 50 20 37 30 42 46 28 36 14 46 19 30 6 20 22 20Z"
                                  fill="none" stroke="#0b4d3c" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#starPatternLowongan)" />
                </svg>

                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8 relative">

                    {/* ================= BINGKAI EMAS LUAR ================= */}
                    <div className="relative rounded-[1.75rem] p-[3px] shadow-[0_25px_60px_-15px_rgba(11,77,60,0.45)]"
                         style={{ background: 'linear-gradient(135deg,#f6e3a1 0%,#c9962e 30%,#8a6318 55%,#e8c774 75%,#c9962e 100%)' }}>
                        <div className="rounded-[calc(1.75rem-3px)] bg-[#fffdf7] overflow-hidden relative">

                            {/* Ornamen sudut */}
                            {['top-3 left-3', 'top-3 right-3 -scale-x-100', 'bottom-3 left-3 -scale-y-100', 'bottom-3 right-3 -scale-x-100 -scale-y-100'].map((pos, i) => (
                                <svg key={i} className={`absolute ${pos} w-10 h-10 text-amber-500/70 pointer-events-none z-20`} viewBox="0 0 40 40" fill="none">
                                    <path d="M2 2v14M2 2h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    <path d="M2 20c0-10 8-18 18-18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                                </svg>
                            ))}

                            {/* ================= HEADER — GAYA "PAPAN PENGUMUMAN RESMI" ================= */}
                            <div className="relative px-8 pt-10 pb-8 text-center overflow-hidden"
                                 style={{ background: 'linear-gradient(160deg,#0b4d3c 0%,#0e5c47 45%,#083227 100%)' }}>
                                <div className="absolute top-0 left-0 w-full h-[3px]" style={{ background: 'linear-gradient(90deg,transparent,#f6d375,transparent)' }} />

                                {/* Lambang / crest */}
                                <div className="mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ring-2 ring-amber-300/70 shadow-lg"
                                     style={{ background: 'linear-gradient(150deg,#f6e3a1,#c9962e)' }}>
                                    <FieldIcon path={ICONS.megaphone} className="w-7 h-7 text-[#0b4d3c]" />
                                </div>

                                <p className="text-[11px] tracking-[0.4em] text-amber-300/90 font-semibold uppercase mb-1">Bursa Karir &middot; UNUHA</p>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    Bagikan Lowongan Pekerjaan
                                </h3>

                                <div className="flex items-center justify-center gap-3 mt-3">
                                    <span className="h-px w-10 bg-amber-300/50" />
                                    <span className="w-1.5 h-1.5 rotate-45 bg-amber-300" />
                                    <span className="h-px w-10 bg-amber-300/50" />
                                </div>

                                <p className="text-sm text-emerald-100/80 mt-3 max-w-md mx-auto">
                                    Bantu sesama alumni dan adik tingkat mendapatkan peluang karir terbaik di instansi/perusahaan Anda.
                                </p>

                                <span className="inline-flex items-center gap-1.5 mt-5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#0b4d3c] shadow-md"
                                      style={{ background: 'linear-gradient(150deg,#f6e3a1,#d9ad3f)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0b4d3c]" />
                                    Tayang ke Seluruh Alumni
                                </span>
                            </div>

                            {/* ================= ALERT SUKSES ================= */}
                            {pesanSukses && (
                                <div className="mx-8 mt-6 flex items-center justify-between gap-3 rounded-xl border border-amber-300/70 bg-gradient-to-r from-amber-50 to-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-800 shadow-sm animate-fade-in">
                                    <span className="flex items-center gap-2">
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-amber-200 text-xs shrink-0">✓</span>
                                        Lowongan kerja berhasil dipublikasikan ke sistem!
                                    </span>
                                    <Link href={route('dashboard')} className="text-xs underline text-emerald-800 font-bold hover:text-emerald-900 whitespace-nowrap">
                                        Lihat Dashboard
                                    </Link>
                                </div>
                            )}

                            {/* ================= FORM CONTENT ================= */}
                            <form onSubmit={submit} className="px-8 py-9 space-y-10">

                                {/* --- SECTION: INFORMASI POSISI --- */}
                                <section>
                                    <SectionHeading icon={ICONS.briefcase} eyebrow="Bagian I" title="Informasi Posisi" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                                        <Field icon={ICONS.badge}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Posisi / Jabatan Pekerjaan" />
                                            <TextInput
                                                type="text"
                                                className={inputBase}
                                                value={data.posisi}
                                                onChange={e => setData('posisi', e.target.value)}
                                                placeholder="Contoh: Frontend Developer, Staff Admin"
                                                required
                                            />
                                            <InputError message={errors.posisi} className="mt-1.5" />
                                        </Field>

                                        <Field icon={ICONS.building}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Nama Perusahaan / Instansi" />
                                            <TextInput
                                                type="text"
                                                className={inputBase}
                                                value={data.perusahaan}
                                                onChange={e => setData('perusahaan', e.target.value)}
                                                placeholder="Contoh: PT. Maju Mundur Sejahtera"
                                                required
                                            />
                                            <InputError message={errors.perusahaan} className="mt-1.5" />
                                        </Field>

                                        <Field icon={ICONS.pin}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Lokasi Penempatan" />
                                            <TextInput
                                                type="text"
                                                className={inputBase}
                                                value={data.lokasi}
                                                onChange={e => setData('lokasi', e.target.value)}
                                                placeholder="Contoh: Jakarta Selatan, Bandar Lampung, Remote"
                                                required
                                            />
                                            <InputError message={errors.lokasi} className="mt-1.5" />
                                        </Field>

                                        <Field icon={ICONS.clock}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Tipe Pekerjaan" />
                                            <select
                                                className={selectBase}
                                                value={data.tipe_pekerjaan}
                                                onChange={e => setData('tipe_pekerjaan', e.target.value)}
                                            >
                                                <option value="Full-Time">Full-Time (Penuh Waktu)</option>
                                                <option value="Part-Time">Part-Time (Paruh Waktu)</option>
                                                <option value="Contract">Contract (Kontrak)</option>
                                                <option value="Internship">Internship (Magang)</option>
                                                <option value="Freelance">Freelance (Lepas Waktu)</option>
                                            </select>
                                            <InputError message={errors.tipe_pekerjaan} className="mt-1.5" />
                                        </Field>
                                    </div>
                                </section>

                                {/* --- SECTION: DESKRIPSI & PERSYARATAN --- */}
                                <section>
                                    <SectionHeading icon={ICONS.scroll} eyebrow="Bagian II" title="Deskripsi & Persyaratan" />
                                    <div className="relative">
                                        <div className="pointer-events-none absolute left-3 top-[2.35rem] text-emerald-700/70 z-10">
                                            <FieldIcon path={ICONS.scroll} />
                                        </div>
                                        <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Deskripsi & Persyaratan Pekerjaan" />
                                        <textarea
                                            className="mt-1 block w-full rounded-lg border-stone-300/80 bg-[#fffdf7] pl-10 pr-3 py-2.5 text-[13.5px] text-stone-800 shadow-sm placeholder:text-stone-400 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/40 transition-colors"
                                            rows="5"
                                            value={data.deskripsi}
                                            onChange={e => setData('deskripsi', e.target.value)}
                                            placeholder="Tuliskan detail pekerjaan, kualifikasi, minimal pendidikan, dll..."
                                            required
                                        ></textarea>
                                        <InputError message={errors.deskripsi} className="mt-1.5" />
                                    </div>
                                </section>

                                {/* --- SECTION: KONTAK & LAMARAN --- */}
                                <section>
                                    <SectionHeading icon={ICONS.mail} eyebrow="Bagian III" title="Kontak & Lamaran" />
                                    <Field icon={ICONS.mail}>
                                        <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Kontak Pengiriman Lamaran / Link Pendaftaran" />
                                        <TextInput
                                            type="text"
                                            className={inputBase}
                                            value={data.kontak}
                                            onChange={e => setData('kontak', e.target.value)}
                                            placeholder="Contoh: hrd@perusahaan.com atau No WhatsApp / Link Google Form"
                                            required
                                        />
                                        <InputError message={errors.kontak} className="mt-1.5" />
                                    </Field>
                                </section>

                                {/* ================= AKSI BAWAH ================= */}
                                <div className="flex items-center justify-between mt-2 pt-7 border-t border-amber-200/60">
                                    <p className="hidden sm:block text-[11px] text-stone-400 italic">
                                        Lowongan akan tampil di Bursa Karir dan dapat dilihat oleh seluruh alumni.
                                    </p>
                                    <div className="flex items-center gap-3 ml-auto">
                                        <Link
                                            href={route('dashboard')}
                                            className="inline-flex items-center px-5 py-2.5 bg-white border border-stone-300 rounded-xl font-bold text-xs text-stone-700 uppercase tracking-widest shadow-sm hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 transition ease-in-out duration-150"
                                        >
                                            Kembali
                                        </Link>

                                        <PrimaryButton
                                            className="relative py-2.5 px-7 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-150 border border-amber-300/60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-700 text-[#0b4d3c]"
                                            style={{ background: 'linear-gradient(150deg,#f6e3a1,#d9ad3f)' }}
                                            disabled={processing}
                                        >
                                            {processing ? 'Memproses...' : 'Bagikan Lowongan Sekarang'}
                                        </PrimaryButton>
                                    </div>
                                </div>
                            </form>

                            {/* Kaki bingkai */}
                            <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg,#c9962e,#f6e3a1,#c9962e)' }} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}