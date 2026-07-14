import React, { useState } from 'react';
import axios from 'axios';
import { Link, Head } from '@inertiajs/react'; // <-- Ditambahkan untuk navigasi Inertia

// Struktur Fakultas -> Program Studi UNUHA, disamakan persis dengan Dashboard.jsx (Admin)
// supaya data yang diinput alumni di sini konsisten dengan yang dikelola/difilter admin.
const STRUKTUR_FAKULTAS = {
    'Fakultas Sains & Teknologi': ['Informatika', 'Matematika', 'Sains Pertanian'],
    'Fakultas Pendidikan Agama Islam': ['Pendidikan Agama Islam', 'Pendidikan Guru Madrasah Ibtidaiyah'],
    'Fakultas Ilmu Pendidikan': ['Pendidikan Fisika', 'Pendidikan Bahasa Inggris', 'Pendidikan Ekonomi', 'Pendidikan Bahasa dan Sastra Indonesia', 'Pendidikan Teknologi Informasi'],
};
const DAFTAR_FAKULTAS = Object.keys(STRUKTUR_FAKULTAS);

export default function FormRegistrasi() {
    // Menyimpan data ketikan user
    // PENTING: nama field 'program_studi' & 'fakultas' harus sama persis dengan $fillable di Model Alumni.php,
    // supaya data yang tersimpan otomatis muncul & bisa difilter di Dashboard Admin.
    const [formData, setFormData] = useState({
        nim: '', nama: '', nik: '', fakultas: '', program_studi: '', tahun_lulus: '', domisili: '', alamat: '', no_hp: '', nama_orang_tua: ''
    });

    const [pesan, setPesan] = useState('');
    const [statusTipe, setStatusTipe] = useState(''); // 'sukses' atau 'gagal' -- menentukan warna & isi popup
    const [modalHasil, setModalHasil] = useState(false); // Kontrol tampil/sembunyi popup hasil simpan (BARU)

    // Saat Fakultas diganti, Program Studi yang sudah terpilih sebelumnya bisa jadi tidak valid lagi
    // (misal pindah dari Informatika ke Fakultas lain) -- reset supaya tidak nyangkut data yang salah.
    const handleFakultasChange = (value) => {
        setFormData({ ...formData, fakultas: value, program_studi: '' });
    };

    // Fungsi yang dipanggil saat tombol submit ditekan
    const handleSubmit = (e) => {
        e.preventDefault();

        // Mengirim data ke API Laravel
        axios.post('/api/alumni-baru', formData)
            .then(res => {
                setStatusTipe('sukses');
                setPesan(res.data.message);
                setModalHasil(true); // Tampilkan popup hasil (BARU)
                // Kosongkan form setelah berhasil
                setFormData({ nim: '', nama: '', nik: '', fakultas: '', program_studi: '', tahun_lulus: '', domisili: '', alamat: '', no_hp: '', nama_orang_tua: '' });
            })
            .catch(error => {
                setStatusTipe('gagal');
                // Jika Laravel mengirim detail error validasi (422), tampilkan pesannya langsung
                // supaya jelas kolom mana yang bermasalah, bukan cuma teks generik.
                const pesanServer = error.response?.data?.message;
                const errorValidasi = error.response?.data?.errors;
                if (errorValidasi) {
                    const daftarError = Object.values(errorValidasi).flat().join(' ');
                    setPesan(daftarError);
                } else if (pesanServer) {
                    setPesan(pesanServer);
                } else {
                    setPesan("Terjadi kesalahan. Pastikan NIM atau NIK belum pernah didaftarkan.");
                }
                setModalHasil(true); // Tampilkan popup hasil juga saat gagal (BARU)
                console.error(error);
            });
    };

    return (
        <div className="min-h-screen flex bg-gray-50 font-sans">
            <Head title="Pendataan Alumni - UNUHA">
                {/* Favicon custom bertema alumni (topi wisuda) menggantikan logo Laravel */}
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23065f46'/%3E%3Cpath d='M32 16 L54 25 L32 34 L10 25 Z' fill='%23FBBF24'/%3E%3Cpath d='M20 29 V41 C20 44 25 47 32 47 C39 47 44 44 44 41 V29 L32 34 Z' fill='%23ECFDF5'/%3E%3Cline x1='54' y1='25' x2='54' y2='38' stroke='%23FBBF24' stroke-width='2'/%3E%3Ccircle cx='54' cy='39' r='2' fill='%23FBBF24'/%3E%3C/svg%3E"
                />
            </Head>

            {/* Kiri: Bagian Branding/Banner Kampus (Hanya tampil di layar besar), disamakan dengan halaman Login */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 items-center justify-center text-white p-12 relative overflow-hidden">
                {/* Blur dekorasi utama */}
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

                {/* Vignette lembut */}
                <div
                    className="absolute inset-0"
                    style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(2, 24, 18, 0.35) 100%)' }}
                ></div>

                {/* Bingkai tipis emas, kesan sertifikat resmi */}
                <div className="pointer-events-none absolute inset-6 border border-amber-300/20 rounded-[2rem]"></div>

                <div className="max-w-md text-center z-10 relative">
                    <div className="inline-flex items-center justify-center bg-white p-4 rounded-2xl mb-8 shadow-2xl shadow-emerald-950/40 ring-4 ring-amber-300/20">
                        <span className="text-4xl">🎓</span>
                    </div>
                    <h1 className="text-4xl font-extrabold mb-4 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                        Form Pendataan Alumni UNUHA
                    </h1>

                    {/* Divider ornamen emas */}
                    <div className="flex items-center justify-center gap-3 mb-5">
                        <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-300/60" />
                        <span className="w-1.5 h-1.5 rotate-45 bg-amber-300/80" />
                        <span className="h-px w-10 bg-gradient-to-l from-transparent to-amber-300/60" />
                    </div>

                    <p className="text-lg text-emerald-100/80">
                        Lengkapi data diri Anda sebagai syarat pendaftaran Yudisium dan pengambilan
                        ijazah. Data ini akan digunakan untuk pelacakan lulusan (tracer study)
                        Universitas Nurul Huda.
                    </p>
                </div>
            </div>

            {/* Kanan: Bagian Form Pendataan */}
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
                {/* Dekorasi blur lembut di belakang kartu form */}
                <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
                    <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-amber-200/30 blur-3xl"></div>
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-emerald-200/30 blur-3xl"></div>
                </div>

                <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl shadow-emerald-950/10 border border-emerald-900/5 p-8 md:p-10 relative overflow-hidden z-10">
                    {/* Aksen bar gradient di atas kartu form */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-700 via-emerald-500 to-amber-400" />

                    <div className="mb-8">
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Formulir Resmi Tracer Study
                        </span>
                        <h2 className="text-2xl font-bold text-emerald-950 mb-2 tracking-tight">Lengkapi Data Diri 📝</h2>
                        <p className="text-slate-500 text-sm">
                            Silakan isi data diri Anda sebagai syarat pendaftaran Yudisium / Pengambilan Ijazah. Kolom bertanda <span className="text-amber-500 font-bold">*</span> wajib diisi.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* ================= SECTION: DATA DIRI ================= */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 text-white text-[11px] font-bold flex items-center justify-center shadow-sm shadow-emerald-900/30">1</span>
                                <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Data Diri</h3>
                                <span className="h-px flex-1 bg-gradient-to-r from-emerald-900/15 to-transparent" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        NIM <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Masukkan NIM Anda"
                                        required
                                        value={formData.nim}
                                        onChange={e => setFormData({ ...formData, nim: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Nama Lengkap <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Masukkan nama lengkap"
                                        required
                                        value={formData.nama}
                                        onChange={e => setFormData({ ...formData, nama: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        NIK <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Masukkan NIK sesuai KTP"
                                        required
                                        value={formData.nik}
                                        onChange={e => setFormData({ ...formData, nik: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Domisili <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Kota tempat tinggal saat ini"
                                        required
                                        value={formData.domisili}
                                        onChange={e => setFormData({ ...formData, domisili: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Alamat Lengkap <span className="text-amber-500">*</span>
                                    </label>
                                    <textarea
                                        placeholder="Alamat sesuai domisili asal"
                                        required
                                        value={formData.alamat}
                                        onChange={e => setFormData({ ...formData, alamat: e.target.value })}
                                        rows="2"
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition resize-y shadow-sm"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* ================= SECTION: DATA AKADEMIK ================= */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 text-white text-[11px] font-bold flex items-center justify-center shadow-sm shadow-emerald-900/30">2</span>
                                <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Data Akademik</h3>
                                <span className="h-px flex-1 bg-gradient-to-r from-emerald-900/15 to-transparent" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Fakultas <span className="text-amber-500">*</span>
                                    </label>
                                    <select
                                        value={formData.fakultas}
                                        onChange={e => handleFakultasChange(e.target.value)}
                                        required
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 transition shadow-sm"
                                    >
                                        <option value="">Pilih Fakultas</option>
                                        {DAFTAR_FAKULTAS.map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Program Studi <span className="text-amber-500">*</span>
                                    </label>
                                    <select
                                        value={formData.program_studi}
                                        onChange={e => setFormData({ ...formData, program_studi: e.target.value })}
                                        required
                                        disabled={!formData.fakultas}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 transition shadow-sm disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
                                    >
                                        <option value="">{formData.fakultas ? 'Pilih Program Studi' : 'Pilih Fakultas dahulu'}</option>
                                        {(STRUKTUR_FAKULTAS[formData.fakultas] || []).map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Tahun Lulus <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="Contoh: 2024"
                                        required
                                        min="1990"
                                        max="2100"
                                        value={formData.tahun_lulus}
                                        onChange={e => setFormData({ ...formData, tahun_lulus: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* ================= SECTION: KONTAK ================= */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 text-white text-[11px] font-bold flex items-center justify-center shadow-sm shadow-emerald-900/30">3</span>
                                <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Kontak</h3>
                                <span className="h-px flex-1 bg-gradient-to-r from-emerald-900/15 to-transparent" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Nomor HP/WA Aktif <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Contoh: 08xxxxxxxxxx"
                                        required
                                        value={formData.no_hp}
                                        onChange={e => setFormData({ ...formData, no_hp: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-emerald-950 mb-1.5">
                                        Nama Orang Tua/Wali <span className="text-amber-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Nama orang tua atau wali"
                                        required
                                        value={formData.nama_orang_tua}
                                        onChange={e => setFormData({ ...formData, nama_orang_tua: e.target.value })}
                                        className="mt-1 block w-full bg-emerald-50/60 border border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition shadow-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Tombol Simpan */}
                        <div className="mt-8">
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 hover:from-emerald-800 hover:to-emerald-950 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-900/25 hover:shadow-lg hover:shadow-emerald-900/30 focus:ring-4 focus:ring-amber-400/30 transition-all"
                            >
                                Simpan Data Saya
                            </button>
                        </div>

                        {/* TOMBOL KEMBALI KE DASHBOARD PUBLIK (DITAMBAHKAN) */}
                        <Link
                            href="/"
                            className="w-full flex justify-center py-3 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-sm rounded-xl transition-all shadow-sm"
                        >
                            Kembali ke Dashboard Publik
                        </Link>
                    </form>
                </div>
            </div>

            {/* ================= POPUP HASIL SIMPAN (BARU) ================= */}
            {modalHasil && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden text-center relative">
                        {/* Garis aksen atas */}
                        <div className={`h-2 ${statusTipe === 'sukses' ? 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-400' : 'bg-gradient-to-r from-red-400 to-red-600'}`} />

                        <div className="p-8">
                            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-5 shadow-md ${
                                statusTipe === 'sukses' ? 'bg-emerald-50 border border-emerald-200 ring-4 ring-amber-100/60' : 'bg-red-50 border border-red-200'
                            }`}>
                                {statusTipe === 'sukses' ? '✅' : '⚠️'}
                            </div>

                            <h3 className={`text-lg font-bold mb-2 tracking-tight ${statusTipe === 'sukses' ? 'text-emerald-950' : 'text-red-700'}`}>
                                {statusTipe === 'sukses' ? 'Data Berhasil Disimpan!' : 'Data Gagal Disimpan'}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-6">
                                {pesan}
                            </p>

                            <div className="flex flex-col gap-2.5">
                                {statusTipe === 'sukses' ? (
                                    <Link
                                        href="/"
                                        className="w-full flex justify-center py-3 bg-gradient-to-r from-emerald-700 to-emerald-900 hover:from-emerald-800 hover:to-emerald-950 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-900/25 transition-all"
                                    >
                                        Kembali ke Beranda Publik
                                    </Link>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => setModalHasil(false)}
                                            className="w-full flex justify-center py-3 bg-gradient-to-r from-emerald-700 to-emerald-900 hover:from-emerald-800 hover:to-emerald-950 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-900/25 transition-all"
                                        >
                                            Coba Lagi
                                        </button>
                                        <Link
                                            href="/"
                                            className="w-full flex justify-center py-3 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-sm rounded-xl transition-all shadow-sm"
                                        >
                                            Kembali ke Beranda Publik
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}