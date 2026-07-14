import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import InputError from '@/Components/InputError';
import { useEffect, useState } from 'react';

// Struktur Fakultas -> Program Studi UNUHA, disamakan persis dengan FormRegistrasi.jsx & Dashboard.jsx (Admin)
// supaya data yang diisi/diperbarui alumni di sini tetap konsisten dengan yang dikelola/difilter admin.
const STRUKTUR_FAKULTAS = {
    'Fakultas Sains & Teknologi': ['Informatika', 'Matematika', 'Sains Pertanian'],
    'Fakultas Pendidikan Agama Islam': ['Pendidikan Agama Islam', 'Pendidikan Guru Madrasah Ibtidaiyah'],
    'Fakultas Ilmu Pendidikan': ['Pendidikan Fisika', 'Pendidikan Bahasa Inggris', 'Pendidikan Ekonomi', 'Pendidikan Bahasa dan Sastra Indonesia', 'Pendidikan Teknologi Informasi'],
};
const DAFTAR_FAKULTAS = Object.keys(STRUKTUR_FAKULTAS);

/* ============================================================
   Ikon garis tipis bergaya "engraving" — dipakai di label field
   supaya form terasa seperti sertifikat resmi, bukan form biasa.
   ============================================================ */
const FieldIcon = ({ path, className = '' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
         strokeLinecap="round" strokeLinejoin="round" className={`w-4 h-4 ${className}`}>
        <path d={path} />
    </svg>
);

const ICONS = {
    id: 'M3 6h18v12H3zM3 10h18M7 15h4',
    fingerprint: 'M12 3c-3.3 0-6 2.7-6 6v3c0 3.9-1 6-2 7M12 3c3.3 0 6 2.7 6 6v3c0 2 .3 3.6.8 4.8M8.5 20.5C9.7 18.7 10 16.7 10 15v-6a2 2 0 1 1 4 0v7c0 1 .2 2 .6 3M14.5 21c-.7-1.3-1-2.7-1-4v-8',
    building: 'M4 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16M4 21h16M12 21v-6h3a1 1 0 0 1 1 1v5M9 8h.01M9 11h.01M9 14h.01M6 8h.01M6 11h.01M6 14h.01',
    book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z',
    calendar: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
    pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    home: 'M3 11.5 12 4l9 7.5M5 10v10h14V10',
    users: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.8 2.1Z',
    briefcase: 'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18',
    badge: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.5 7 22l5-3 5 3-1.2-8.5',
    cap: 'M2 9 12 4l10 5-10 5-10-5Zm4 3v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5M20 9v6',
};

export default function Profile({ auth, alumniData }) {
    const [pesanSukses, setPesanSukses] = useState(false);

    // Memuat font Playfair Display (display/serif) & Inter (body) khusus untuk halaman ini,
    // agar tampilan terasa seperti sertifikat resmi tanpa mengubah font global aplikasi.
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

    // Menggunakan data lama jika ada, atau string kosong jika belum pernah isi
    // PENTING: nama field 'fakultas', 'program_studi', 'tahun_lulus' harus sama persis dengan
    // validasi di route POST /profil-alumni (web.php) & $fillable Model Alumni.php.
    const { data, setData, post, processing, errors } = useForm({
        nim: alumniData?.nim || '',
        nik: alumniData?.nik || '',
        fakultas: alumniData?.fakultas || '',
        program_studi: alumniData?.program_studi || '',
        tahun_lulus: alumniData?.tahun_lulus || '',
        domisili: alumniData?.domisili || '',
        alamat: alumniData?.alamat || '',
        no_hp: alumniData?.no_hp || '',
        nama_orang_tua: alumniData?.nama_orang_tua || '',
        status_kerja: alumniData?.status_kerja || 'Belum Bekerja',
        nama_perusahaan: alumniData?.nama_perusahaan || '',
        posisi: alumniData?.posisi || '',
    });

    // Saat Fakultas diganti, Program Studi yang sudah terpilih sebelumnya bisa jadi tidak valid lagi
    // (misal pindah dari Informatika ke Fakultas lain) -- reset supaya tidak nyangkut data yang salah.
    const handleFakultasChange = (value) => {
        setData('fakultas', value);
        setData('program_studi', '');
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('profil.alumni'), {
            onSuccess: () => {
                setPesanSukses(true);
                setTimeout(() => setPesanSukses(false), 3000);
            }
        });
    };

    // Kelas dasar bersama untuk input teks & textarea, gaya "kertas sertifikat"
    const inputBase = "peer mt-1 block w-full rounded-lg border-stone-300/80 bg-[#fffdf7] pl-10 pr-3 py-2.5 text-[13.5px] text-stone-800 shadow-sm placeholder:text-stone-400 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/40 transition-colors";
    const selectBase = "peer mt-1 block w-full rounded-lg border-stone-300/80 bg-[#fffdf7] pl-10 pr-8 py-2.5 text-[13.5px] font-medium text-stone-800 shadow-sm focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/40 transition-colors disabled:bg-stone-100 disabled:text-stone-400 disabled:cursor-not-allowed appearance-none";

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
            header={<h2 className="text-xl font-bold leading-tight text-[#0b4d3c]" style={{ fontFamily: "'Playfair Display', serif" }}>Profil Alumni</h2>}
        >
            <Head title="Profil Alumni" />

            <div
                className="relative py-12 min-h-[calc(100vh-64px)] overflow-hidden"
                style={{
                    fontFamily: "'Inter', sans-serif",
                    background: 'radial-gradient(circle at 20% 10%, #f4ecd8 0%, #ece2c8 35%, #e4d7b8 100%)',
                }}
            >
                {/* Motif bintang geometris halus (nuansa arsitektur Islami) sebagai latar */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="starPattern" width="56" height="56" patternUnits="userSpaceOnUse">
                            <path d="M28 4 34 20 50 20 37 30 42 46 28 36 14 46 19 30 6 20 22 20Z"
                                  fill="none" stroke="#0b4d3c" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#starPattern)" />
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

                            {/* ================= HEADER — GAYA "SERTIFIKAT" ================= */}
                            <div className="relative px-8 pt-10 pb-8 text-center overflow-hidden"
                                 style={{ background: 'linear-gradient(160deg,#0b4d3c 0%,#0e5c47 45%,#083227 100%)' }}>
                                <div className="absolute top-0 left-0 w-full h-[3px]" style={{ background: 'linear-gradient(90deg,transparent,#f6d375,transparent)' }} />

                                {/* Lambang / crest */}
                                <div className="mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center ring-2 ring-amber-300/70 shadow-lg"
                                     style={{ background: 'linear-gradient(150deg,#f6e3a1,#c9962e)' }}>
                                    <FieldIcon path={ICONS.cap} className="w-7 h-7 text-[#0b4d3c]" />
                                </div>

                                <p className="text-[11px] tracking-[0.4em] text-amber-300/90 font-semibold uppercase mb-1">Tracer Study &middot; UNUHA</p>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    Berkas Data Diri Alumni
                                </h3>

                                <div className="flex items-center justify-center gap-3 mt-3">
                                    <span className="h-px w-10 bg-amber-300/50" />
                                    <span className="w-1.5 h-1.5 rotate-45 bg-amber-300" />
                                    <span className="h-px w-10 bg-amber-300/50" />
                                </div>

                                <p className="text-sm text-emerald-100/80 mt-3 max-w-md mx-auto">
                                    Mohon lengkapi data berikut dengan benar dan terbaru — data ini menjadi dasar resmi bagi laporan Tracer Study almamater.
                                </p>

                                <span className="inline-flex items-center gap-1.5 mt-5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#0b4d3c] shadow-md"
                                      style={{ background: 'linear-gradient(150deg,#f6e3a1,#d9ad3f)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0b4d3c]" />
                                    Wajib Diisi Lengkap
                                </span>
                            </div>

                            {/* ================= ALERT SUKSES ================= */}
                            {pesanSukses && (
                                <div className="mx-8 mt-6 flex items-center gap-3 rounded-xl border border-amber-300/70 bg-gradient-to-r from-amber-50 to-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-800 shadow-sm animate-fade-in">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-amber-200 text-xs shrink-0">✓</span>
                                    Data profil Anda berhasil diperbarui secara resmi dalam sistem.
                                </div>
                            )}

                            {/* ================= FORM CONTENT ================= */}
                            <form onSubmit={submit} className="px-8 py-9 space-y-10">

                                {/* --- SECTION: DATA AKADEMIK --- */}
                                <section>
                                    <SectionHeading icon={ICONS.book} eyebrow="Bagian I" title="Data Akademik" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                                        <Field icon={ICONS.id}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Nomor Induk Mahasiswa (NIM)" />
                                            <TextInput type="text" className={inputBase} value={data.nim} onChange={e => setData('nim', e.target.value)} required />
                                            <InputError message={errors.nim} className="mt-1.5" />
                                        </Field>
                                        <Field icon={ICONS.fingerprint}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Nomor Induk Kependudukan (NIK)" />
                                            <TextInput type="text" className={inputBase} value={data.nik} onChange={e => setData('nik', e.target.value)} required />
                                            <InputError message={errors.nik} className="mt-1.5" />
                                        </Field>

                                        <Field icon={ICONS.building}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Fakultas" />
                                            <select className={selectBase} value={data.fakultas} onChange={e => handleFakultasChange(e.target.value)} required>
                                                <option value="">Pilih Fakultas</option>
                                                {DAFTAR_FAKULTAS.map(f => <option key={f} value={f}>{f}</option>)}
                                            </select>
                                            <InputError message={errors.fakultas} className="mt-1.5" />
                                        </Field>

                                        <Field icon={ICONS.book}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Program Studi" />
                                            <select className={selectBase} value={data.program_studi} onChange={e => setData('program_studi', e.target.value)} required disabled={!data.fakultas}>
                                                <option value="">{data.fakultas ? 'Pilih Program Studi' : 'Pilih Fakultas dahulu'}</option>
                                                {(STRUKTUR_FAKULTAS[data.fakultas] || []).map(p => <option key={p} value={p}>{p}</option>)}
                                            </select>
                                            <InputError message={errors.program_studi} className="mt-1.5" />
                                        </Field>

                                        <Field icon={ICONS.calendar}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Tahun Lulus" />
                                            <TextInput type="number" min="1990" max="2100" className={inputBase} value={data.tahun_lulus} onChange={e => setData('tahun_lulus', e.target.value)} required />
                                            <InputError message={errors.tahun_lulus} className="mt-1.5" />
                                        </Field>
                                    </div>
                                </section>

                                {/* --- SECTION: DATA PRIBADI & KELUARGA --- */}
                                <section>
                                    <SectionHeading icon={ICONS.users} eyebrow="Bagian II" title="Data Pribadi & Keluarga" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                                        <Field icon={ICONS.pin}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Kota Domisili Saat Ini" />
                                            <TextInput type="text" className={inputBase} value={data.domisili} onChange={e => setData('domisili', e.target.value)} required />
                                            <InputError message={errors.domisili} className="mt-1.5" />
                                        </Field>
                                        <Field icon={ICONS.phone}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Nomor HP / WhatsApp Aktif" />
                                            <TextInput type="text" className={inputBase} value={data.no_hp} onChange={e => setData('no_hp', e.target.value)} required />
                                            <InputError message={errors.no_hp} className="mt-1.5" />
                                        </Field>
                                        <Field icon={ICONS.users}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Nama Orang Tua / Wali" />
                                            <TextInput type="text" className={inputBase} value={data.nama_orang_tua} onChange={e => setData('nama_orang_tua', e.target.value)} required />
                                            <InputError message={errors.nama_orang_tua} className="mt-1.5" />
                                        </Field>
                                        <div className="relative md:row-span-1">
                                            <div className="pointer-events-none absolute left-3 top-[2.35rem] text-emerald-700/70 z-10">
                                                <FieldIcon path={ICONS.home} />
                                            </div>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Alamat Lengkap" />
                                            <textarea
                                                className="mt-1 block w-full rounded-lg border-stone-300/80 bg-[#fffdf7] pl-10 pr-3 py-2.5 text-[13.5px] text-stone-800 shadow-sm placeholder:text-stone-400 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/40 transition-colors"
                                                rows="3"
                                                value={data.alamat}
                                                onChange={e => setData('alamat', e.target.value)}
                                                required
                                            ></textarea>
                                            <InputError message={errors.alamat} className="mt-1.5" />
                                        </div>
                                    </div>
                                </section>

                                {/* --- SECTION: DATA PEKERJAAN --- */}
                                <section>
                                    <SectionHeading icon={ICONS.briefcase} eyebrow="Bagian III" title="Data Pekerjaan" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                                        <Field icon={ICONS.badge}>
                                            <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Status Pekerjaan" />
                                            <select className={selectBase} value={data.status_kerja} onChange={e => setData('status_kerja', e.target.value)}>
                                                <option value="Bekerja">Sudah Bekerja</option>
                                                <option value="Belum Bekerja">Belum Bekerja</option>
                                                <option value="Wiraswasta">Wiraswasta</option>
                                                <option value="Studi Lanjut">Studi Lanjut (S2/S3)</option>
                                            </select>
                                        </Field>

                                        {(data.status_kerja === 'Bekerja' || data.status_kerja === 'Wiraswasta') && (
                                            <>
                                                <Field icon={ICONS.building}>
                                                    <div className="animate-fade-in">
                                                        <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Nama Instansi / Perusahaan" />
                                                        <TextInput type="text" className={inputBase} value={data.nama_perusahaan} onChange={e => setData('nama_perusahaan', e.target.value)} />
                                                    </div>
                                                </Field>
                                                <Field icon={ICONS.badge}>
                                                    <div className="animate-fade-in">
                                                        <InputLabel className="text-stone-700 font-bold text-xs uppercase tracking-wide" value="Posisi / Jabatan" />
                                                        <TextInput type="text" className={inputBase} value={data.posisi} onChange={e => setData('posisi', e.target.value)} />
                                                    </div>
                                                </Field>
                                            </>
                                        )}
                                    </div>
                                </section>

                                {/* ================= AKSI BAWAH ================= */}
                                <div className="flex items-center justify-between mt-2 pt-7 border-t border-amber-200/60">
                                    <p className="hidden sm:block text-[11px] text-stone-400 italic">
                                        Data akan diverifikasi oleh admin sebelum digunakan dalam laporan resmi.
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
                                            {processing ? 'Menyimpan...' : 'Simpan Pembaruan Data'}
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