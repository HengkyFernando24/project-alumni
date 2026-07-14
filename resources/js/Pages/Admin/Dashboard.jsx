import { useState, useMemo } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Struktur tetap Fakultas -> Program Studi UNUHA.
// Kalau kampus buka/tutup prodi, atau ganti nama fakultas, INI yang harus diedit manual.
const STRUKTUR_FAKULTAS = {
    'Fakultas Sains & Teknologi': ['Informatika', 'Matematika', 'Sains Pertanian'],
    'Fakultas Pendidikan Agama Islam': ['Pendidikan Agama Islam', 'Pendidikan Guru Madrasah Ibtidaiyah'],
    'Fakultas Ilmu Pendidikan': ['Pendidikan Fisika', 'Pendidikan Bahasa Inggris', 'Pendidikan Ekonomi', 'Pendidikan Bahasa dan Sastra Indonesia', 'Pendidikan Teknologi Informasi'],
};
const DAFTAR_FAKULTAS = Object.keys(STRUKTUR_FAKULTAS);

export default function Dashboard({ auth, lowongans, alumnis, totalAlumni, totalLowongan }) {

    // State untuk Modal
    const [modalLowongan, setModalLowongan] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState(null);
    const [modalAlumni, setModalAlumni] = useState(false);

    // State tambahan khusus CRUD Alumni
    const [isEditAlumni, setIsEditAlumni] = useState(false);
    const [editIdAlumni, setEditIdAlumni] = useState(null);

    // Form Handle untuk Lowongan
    const { data: dataL, setData: setDataL, post: postL, put: putL, reset: resetL, errors: errorsL, processing: processingL } = useForm({
        posisi: '', perusahaan: '', lokasi: '', tipe_pekerjaan: 'Full-time', deskripsi: '', kontak: ''
    });

    // Form Handle untuk Alumni
    // PENTING: nama field HARUS sama persis dengan $fillable di Model Alumni.php ('program_studi', bukan 'prodi')
    const { data: dataA, setData: setDataA, post: postA, put: putA, reset: resetA, errors: errorsA, processing: processingA } = useForm({
        nama: '', nim: '', nik: '', program_studi: '', fakultas: '', tahun_lulus: '', domisili: '', alamat: '', no_hp: '', nama_orang_tua: '', status_kerja: 'Belum Bekerja'
    });

    // State Filter Tabel Alumni
    const [filterProdi, setFilterProdi] = useState('');
    const [filterFakultas, setFilterFakultas] = useState('');
    const [filterTahunLulus, setFilterTahunLulus] = useState('');

    // Opsi dropdown Fakultas & Program Studi diambil dari STRUKTUR_FAKULTAS (tetap),
    // bukan dari data alumni yang ada -- supaya prodi/fakultas yang belum ada alumninya pun tetap bisa dipilih & difilter.
    const opsiFakultas = DAFTAR_FAKULTAS;

    // Opsi Program Studi untuk FILTER tabel: mengikuti fakultas yang sedang difilter.
    // Kalau belum pilih fakultas, tampilkan semua prodi dari semua fakultas.
    const opsiProdi = useMemo(() => (
        filterFakultas ? STRUKTUR_FAKULTAS[filterFakultas] : Object.values(STRUKTUR_FAKULTAS).flat()
    ), [filterFakultas]);

    // Tahun lulus TIDAK dihardcode -- ikut apa saja yang sudah pernah diinput alumni, otomatis menyesuaikan.
    const opsiTahunLulus = useMemo(() => (
        Array.from(new Set((alumnis || []).map(a => a.tahun_lulus).filter(Boolean))).sort((a, b) => b - a)
    ), [alumnis]);

    // Data alumni yang sudah difilter sesuai pilihan dropdown
    const alumnisTerfilter = useMemo(() => {
        return (alumnis || []).filter((a) =>
            (filterProdi === '' || a.program_studi === filterProdi) &&
            (filterFakultas === '' || a.fakultas === filterFakultas) &&
            (filterTahunLulus === '' || String(a.tahun_lulus) === String(filterTahunLulus))
        );
    }, [alumnis, filterProdi, filterFakultas, filterTahunLulus]);

    const filterAktif = filterProdi !== '' || filterFakultas !== '' || filterTahunLulus !== '';

    const handleResetFilter = () => {
        setFilterProdi(''); setFilterFakultas(''); setFilterTahunLulus('');
    };

    // Saat filter Fakultas diganti, filter Prodi yang sedang aktif bisa jadi tidak valid lagi
    // (misal sedang filter "Informatika" lalu fakultas diganti ke Ilmu Pendidikan) -- reset supaya tidak nyangkut.
    const handleFilterFakultasChange = (value) => {
        setFilterFakultas(value);
        if (value && !STRUKTUR_FAKULTAS[value].includes(filterProdi)) {
            setFilterProdi('');
        }
    };

    // Font tokens - dipakai konsisten di seluruh halaman
    const fontDisplay = "'Sora', ui-sans-serif, system-ui, sans-serif";
    const fontBody = "'Inter', ui-sans-serif, system-ui, sans-serif";
    const fontData = "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace";

    // ================= AKSI LOWONGAN =================
    const handleTambahLowongan = () => {
        setIsEdit(false); resetL(); setModalLowongan(true);
    };

    const handleEditLowongan = (item) => {
        setIsEdit(true); setEditId(item.id);
        setDataL({
            posisi: item.posisi, perusahaan: item.perusahaan, lokasi: item.lokasi,
            tipe_pekerjaan: item.tipe_pekerjaan, deskripsi: item.deskripsi, kontak: item.kontak
        });
        setModalLowongan(true);
    };

    const submitLowongan = (e) => {
        e.preventDefault();
        if (isEdit) {
            putL(`/admin/lowongan/${editId}`, { onSuccess: () => { setModalLowongan(false); resetL(); } });
        } else {
            postL('/admin/lowongan', { onSuccess: () => { setModalLowongan(false); resetL(); } });
        }
    };

    const handleHapusLowongan = (id, posisi) => {
        if (confirm(`Apakah Anda yakin ingin menghapus postingan "${posisi}"?`)) {
            router.delete(`/admin/lowongan/${id}`);
        }
    };

    // ================= AKSI ALUMNI (CRUD) =================
    const handleTambahAlumni = () => {
        setIsEditAlumni(false);
        resetA();
        setModalAlumni(true);
    };

    const handleEditAlumni = (item) => {
        setIsEditAlumni(true);
        setEditIdAlumni(item.id);
        setDataA({
            nama: item.nama || '',
            nim: item.nim || '',
            nik: item.nik || '',
            program_studi: item.program_studi || '',
            fakultas: item.fakultas || '',
            tahun_lulus: item.tahun_lulus || '',
            domisili: item.domisili || '',
            alamat: item.alamat || '',
            no_hp: item.no_hp || '',
            nama_orang_tua: item.nama_orang_tua || '',
            status_kerja: item.status_kerja || 'Belum Bekerja'
        });
        setModalAlumni(true);
    };

    const submitAlumni = (e) => {
        e.preventDefault();
        if (isEditAlumni) {
            putA(`/admin/alumni/${editIdAlumni}`, { onSuccess: () => { setModalAlumni(false); resetA(); } });
        } else {
            postA('/admin/alumni', { onSuccess: () => { setModalAlumni(false); resetA(); } });
        }
    };

    const handleHapusAlumni = (id, nama) => {
        if (confirm(`Apakah Anda yakin ingin menghapus data alumni "${nama}"?`)) {
            router.delete(`/admin/alumni/${id}`);
        }
    };

    // ================= LAPORAN PDF =================
    const handleUnduhLaporan = () => {
        const doc = new jsPDF();
        const tanggalCetak = new Date().toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        });

        // Header Laporan
        doc.setFontSize(16);
        doc.setTextColor(6, 78, 59);
        doc.text('Laporan Sistem Alumni UNUHA', 14, 18);
        doc.setFontSize(10);
        doc.setTextColor(120, 120, 120);
        doc.text(`Dicetak pada: ${tanggalCetak}`, 14, 24);
        doc.setDrawColor(16, 185, 129);
        doc.setLineWidth(0.8);
        doc.line(14, 28, 196, 28);

        // Ringkasan Statistik
        doc.setFontSize(11);
        doc.setTextColor(6, 78, 59);
        doc.text(`Total Alumni Terdata: ${totalAlumni ?? 0}`, 14, 36);
        doc.text(`Lowongan Aktif: ${totalLowongan ?? 0}`, 100, 36);

        // Tabel Data Alumni
        doc.setFontSize(12);
        doc.setTextColor(6, 78, 59);
        doc.text('Database Master Alumni', 14, 46);
        autoTable(doc, {
            startY: 50,
            head: [['Nama', 'NIM', 'NIK', 'Prodi', 'Fakultas', 'Thn Lulus', 'No. HP', 'Nama Ortu', 'Status', 'Alamat']],
            body: (alumnis || []).map((a) => [
                a.nama || '-', a.nim || '-', a.nik || '-', a.program_studi || '-', a.fakultas || '-', a.tahun_lulus || '-', a.no_hp || '-', a.nama_orang_tua || '-', a.status_kerja || '-', a.alamat || '-'
            ]),
            styles: { fontSize: 8, cellPadding: 3 },
            headStyles: { fillColor: [6, 95, 70], textColor: 255, fontStyle: 'bold' },
            alternateRowStyles: { fillColor: [236, 253, 245] },
            margin: { left: 14, right: 14 },
        });

        // Tabel Data Lowongan
        const afterAlumniY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 12 : 60;
        doc.setFontSize(12);
        doc.setTextColor(6, 78, 59);
        doc.text('Moderasi & Kelola Lowongan Kerja', 14, afterAlumniY);
        autoTable(doc, {
            startY: afterAlumniY + 4,
            head: [['Posisi', 'Perusahaan', 'Lokasi', 'Tipe', 'Kontak']],
            body: (lowongans || []).map((k) => [
                k.posisi || '-', k.perusahaan || '-', k.lokasi || '-', k.tipe_pekerjaan || '-', k.kontak || '-'
            ]),
            styles: { fontSize: 8, cellPadding: 3 },
            headStyles: { fillColor: [6, 95, 70], textColor: 255, fontStyle: 'bold' },
            alternateRowStyles: { fillColor: [236, 253, 245] },
            margin: { left: 14, right: 14 },
        });

        doc.save(`laporan-alumni-unuha-${Date.now()}.pdf`);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full" style={{ fontFamily: fontBody }}>
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950" style={{ fontFamily: fontDisplay }}>Dashboard Panel Administrasi</h2>
                        <p className="text-sm text-emerald-700/80 mt-1 font-medium">Sistem Pelacakan, Manajemen Data Alumni & Bursa Kerja Terpadu</p>
                    </div>
                    <a href="/" className="inline-flex items-center gap-2 text-sm bg-white border border-emerald-200 hover:bg-amber-50 hover:border-amber-300 text-emerald-800 font-bold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group">
                        <span>🌐</span> Lihat Portal Publik <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                </div>
            }
        >
            <Head title="Admin Dashboard">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap"
                    rel="stylesheet"
                />
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23065f46'/%3E%3Cpath d='M32 16 L54 25 L32 34 L10 25 Z' fill='%23FBBF24'/%3E%3Cpath d='M20 29 V41 C20 44 25 47 32 47 C39 47 44 44 44 41 V29 L32 34 Z' fill='%23ECFDF5'/%3E%3Cline x1='54' y1='25' x2='54' y2='38' stroke='%23FBBF24' stroke-width='2'/%3E%3Ccircle cx='54' cy='39' r='2' fill='%23FBBF24'/%3E%3C/svg%3E"
                />
            </Head>

            {/* ================= WRAPPER BACKGROUND HALAMAN (BARU) ================= */}
            <div
                className="relative py-10 min-h-screen overflow-hidden"
                style={{
                    fontFamily: fontBody,
                    backgroundColor: '#f8fafc',
                    backgroundImage: `
                        radial-gradient(circle at 15% 10%, rgba(16, 185, 129, 0.10) 0%, transparent 45%),
                        radial-gradient(circle at 85% 25%, rgba(251, 191, 36, 0.12) 0%, transparent 40%),
                        radial-gradient(circle at 20% 90%, rgba(6, 78, 59, 0.08) 0%, transparent 45%),
                        linear-gradient(180deg, #f8fafc 0%, #ecfdf5 45%, #fffbeb 100%)
                    `,
                }}
            >
                {/* Dekorasi blur mengambang - hanya aksen visual, tidak mengganggu konten */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -top-24 -left-24 w-[26rem] h-[26rem] bg-emerald-400/10 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/4 -right-32 w-[30rem] h-[30rem] bg-amber-300/15 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] bg-emerald-700/5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-[18rem] h-[18rem] bg-amber-400/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Bar Aksi Utama & Unduh Laporan */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-400"></div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-10 bg-gradient-to-b from-emerald-500 to-amber-400 rounded-full"></div>
                            <div>
                                <h3 className="text-slate-800 font-bold" style={{ fontFamily: fontDisplay }}>Ringkasan Sistem</h3>
                                <p className="text-xs text-slate-500 font-medium">Selamat datang kembali, pengendali sistem.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleUnduhLaporan}
                            className="inline-flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-md shadow-emerald-900/10 hover:shadow-lg transition-all duration-200 focus:ring-4 focus:ring-amber-400/40 border border-emerald-900/40"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            Cetak Laporan PDF
                        </button>
                    </div>

                    {/* Ringkasan Statistik & Tombol Cepat */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-10">
                        {/* Card Alumni */}
                        <div className="bg-white p-6 shadow-sm shadow-slate-200/50 rounded-3xl border border-slate-200/60 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
                            <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Database Alumni</p>
                                    <p className="text-5xl font-black text-emerald-950 tracking-tight mt-2" style={{ fontFamily: fontDisplay }}>{totalAlumni}</p>
                                </div>
                                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl ring-1 ring-emerald-100">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                </div>
                            </div>
                            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-400">Sinkronisasi data yudisium</span>
                                <button onClick={handleTambahAlumni} className="text-xs bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white px-4 py-2 rounded-xl font-bold transition-all duration-200 shadow-sm border border-emerald-100 hover:border-emerald-700">
                                    + Daftarkan Alumni
                                </button>
                            </div>
                        </div>

                        {/* Card Lowongan */}
                        <div className="bg-white p-6 shadow-sm shadow-slate-200/50 rounded-3xl border border-slate-200/60 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
                            <div className="absolute top-0 left-0 w-2 h-full bg-amber-400"></div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lowongan Aktif</p>
                                    <p className="text-5xl font-black text-emerald-950 tracking-tight mt-2" style={{ fontFamily: fontDisplay }}>{totalLowongan}</p>
                                </div>
                                <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl ring-1 ring-amber-100">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                            </div>
                            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-400">Portal umum publik</span>
                                <button onClick={handleTambahLowongan} className="text-xs bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white px-4 py-2 rounded-xl font-bold transition-all duration-200 shadow-sm border border-amber-200 hover:border-amber-500">
                                    + Terbitkan Loker
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ================= TABEL DATA ALUMNI ================= */}
                    <div className="w-full bg-white rounded-3xl shadow-sm shadow-slate-200/50 border border-slate-200/60 overflow-hidden mt-6 mb-10">

                        {/* ================= HEADER HIJAU JANGAN DIHAPUS ================= */}
                        <div className="bg-[#0b4d3c] p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
                            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-400 via-amber-300 to-transparent"></div>
                            <div>
                                <h2 className="text-xl font-bold text-white tracking-wide" style={{ fontFamily: fontDisplay }}>
                                    Database Master Alumni
                                </h2>
                                <p className="text-emerald-50/90 text-sm mt-1">
                                    Seluruh arsip data lulusan yang berpartisipasi dalam penelusuran Tracer Study.
                                </p>
                            </div>
                            <button className="px-5 py-2 bg-amber-400/90 hover:bg-amber-300 text-emerald-950 text-sm font-bold rounded-full border border-amber-300/60 shadow-sm transition-all duration-200">
                                Manajemen Tabel
                            </button>
                        </div>
                        {/* ================= AKHIR HEADER HIJAU ================= */}

                        {/* ================= BAR FILTER ALUMNI ================= */}
                        <div className="p-5 bg-slate-50/80 border-b border-slate-200/70 flex flex-col lg:flex-row lg:items-center gap-3">
                            <div className="flex items-center gap-2 text-slate-500 shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-.293.707L12 10.414V15a1 1 0 01-.553.894l-4 2A1 1 0 016 17v-6.586L2.293 5.707A1 1 0 012 5V3z" clipRule="evenodd" />
                                </svg>
                                <span className="text-xs font-bold uppercase tracking-wider" style={{ fontFamily: fontDisplay }}>Filter Data</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                                <select
                                    value={filterFakultas}
                                    onChange={e => handleFilterFakultasChange(e.target.value)}
                                    className="w-full text-sm rounded-xl border-slate-200 bg-white focus:border-emerald-500 focus:ring-emerald-500/20 font-medium text-slate-700 shadow-sm"
                                >
                                    <option value="">Semua Fakultas</option>
                                    {opsiFakultas.map(f => <option key={f} value={f}>{f}</option>)}
                                </select>

                                <select
                                    value={filterProdi}
                                    onChange={e => setFilterProdi(e.target.value)}
                                    className="w-full text-sm rounded-xl border-slate-200 bg-white focus:border-emerald-500 focus:ring-emerald-500/20 font-medium text-slate-700 shadow-sm"
                                >
                                    <option value="">Semua Program Studi</option>
                                    {opsiProdi.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>

                                <select
                                    value={filterTahunLulus}
                                    onChange={e => setFilterTahunLulus(e.target.value)}
                                    className="w-full text-sm rounded-xl border-slate-200 bg-white focus:border-emerald-500 focus:ring-emerald-500/20 font-medium text-slate-700 shadow-sm"
                                >
                                    <option value="">Semua Tahun Lulus</option>
                                    {opsiTahunLulus.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                                    Menampilkan <span className="text-emerald-700 font-bold">{alumnisTerfilter.length}</span> dari {(alumnis || []).length} data
                                </span>
                                {filterAktif && (
                                    <button
                                        onClick={handleResetFilter}
                                        className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-800 px-3 py-2 rounded-lg font-bold transition-all shadow-sm border border-amber-200 whitespace-nowrap"
                                    >
                                        ✕ Reset Filter
                                    </button>
                                )}
                            </div>
                        </div>
                        {/* ================= AKHIR BAR FILTER ================= */}

                        {/* ================= TABEL DATA ALUMNI ================= */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse whitespace-nowrap text-sm">
                                <thead>
                                    <tr className="bg-emerald-50/70 text-[#0b4d3c] uppercase font-bold tracking-wider border-b-2 border-amber-300/70" style={{ fontFamily: fontDisplay, fontSize: '0.7rem', letterSpacing: '0.08em' }}>
                                        <th className="p-4">NIM</th>
                                        <th className="p-4">Nama Lengkap</th>
                                        <th className="p-4">NIK</th>
                                        <th className="p-4">Program Studi</th>
                                        <th className="p-4">Fakultas</th>
                                        <th className="p-4">Thn Lulus</th>
                                        <th className="p-4">Kontak (HP)</th>
                                        <th className="p-4">Domisili</th>
                                        <th className="p-4">Alamat Asal</th>
                                        <th className="p-4">Orang Tua</th>
                                        <th className="p-4">Status Karir</th>
                                        <th className="p-4 text-center">Aksi Operasi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-700">
                                    {alumnisTerfilter && alumnisTerfilter.length > 0 ? alumnisTerfilter.map((alumni) => (
                                        <tr key={alumni.id} className="hover:bg-amber-50/40 transition-colors">

                                            {/* Kolom NIM */}
                                            <td className="p-4 font-semibold text-slate-500" style={{ fontFamily: fontData }}>
                                                {alumni.nim}
                                            </td>

                                            {/* Kolom Nama */}
                                            <td className="p-4 font-bold text-slate-800" style={{ fontFamily: fontDisplay }}>
                                                {alumni.nama}
                                            </td>

                                            {/* Kolom NIK */}
                                            <td className="p-4">
                                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md tabular-nums" style={{ fontFamily: fontData }}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v1H4V6zm0 3h5v5H4V9zm7 0h5v1.5h-5V9zm0 2.5h5V13h-5v-1.5zm0 2.5h5v1h-5v-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {alumni.nik || '-'}
                                                </span>
                                            </td>

                                            {/* Kolom Program Studi */}
                                            <td className="p-4 font-semibold text-slate-700">
                                                {alumni.program_studi || '-'}
                                            </td>

                                            {/* Kolom Fakultas */}
                                            <td className="p-4 text-slate-600">
                                                {alumni.fakultas || '-'}
                                            </td>

                                            {/* Kolom Tahun Lulus */}
                                            <td className="p-4">
                                                <span className="inline-flex text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full tabular-nums" style={{ fontFamily: fontData }}>
                                                    {alumni.tahun_lulus || '-'}
                                                </span>
                                            </td>

                                            {/* Kolom Kontak */}
                                            <td className="p-4 font-semibold tabular-nums" style={{ fontFamily: fontData }}>
                                                {alumni.no_hp}
                                            </td>

                                            {/* Kolom Domisili */}
                                            <td className="p-4">
                                                <div className="flex items-center gap-1.5">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                    </svg>
                                                    {alumni.domisili}
                                                </div>
                                            </td>

                                            {/* Kolom Alamat */}
                                            <td className="p-4 max-w-[150px] truncate text-slate-600" title={alumni.alamat}>
                                                {alumni.alamat}
                                            </td>

                                            {/* Kolom Orang Tua */}
                                            <td className="p-4 text-slate-600">
                                                {alumni.nama_orang_tua || '-'}
                                            </td>

                                            {/* Kolom Status Karir */}
                                            <td className="p-4">
                                                <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${alumni.status_kerja === 'Bekerja' ? 'bg-emerald-100 text-emerald-800' :
                                                    alumni.status_kerja === 'Wiraswasta' ? 'bg-amber-100 text-amber-800' :
                                                        alumni.status_kerja === 'Studi Lanjut' ? 'bg-sky-100 text-sky-800' :
                                                            'bg-slate-100 text-slate-600'
                                                    }`}>
                                                    {alumni.status_kerja || 'Belum Bekerja'}
                                                </span>
                                            </td>

                                            {/* Kolom Aksi */}
                                            <td className="p-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() => handleEditAlumni(alumni)}
                                                        className="bg-amber-500 hover:bg-amber-600 text-white text-xs px-4 py-2 rounded-md font-bold transition-all shadow-sm">
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleHapusAlumni(alumni.id, alumni.nama)}
                                                        className="bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs px-4 py-2 rounded-md font-bold transition-all shadow-sm">
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="12" className="p-10 text-center">
                                                <div className="flex flex-col items-center gap-2">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                                    </svg>
                                                    <p className="text-slate-400 font-medium text-sm">
                                                        {filterAktif ? 'Tidak ada alumni yang cocok dengan filter ini.' : 'Belum ada data alumni yang didaftarkan.'}
                                                    </p>
                                                    {filterAktif && (
                                                        <button onClick={handleResetFilter} className="text-xs text-emerald-700 font-bold hover:underline mt-1">
                                                            Tampilkan semua data
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        {/* ================= AKHIR TABEL ================= */}

                    </div>

                    {/* ================= TABEL LOWONGAN KERJA ================= */}
                    <div className="bg-white shadow-sm shadow-slate-200/50 rounded-3xl border border-slate-200/60 overflow-hidden">
                        <div className="p-6 bg-gradient-to-r from-emerald-900 via-emerald-800 to-[#0b4d3c] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative">
                            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-300 to-amber-400"></div>
                            <div>
                                <h3 className="text-lg font-bold text-white tracking-wide" style={{ fontFamily: fontDisplay }}>Kelola Berita & Lowongan Pekerjaan</h3>
                                <p className="text-xs text-emerald-100/70 mt-1 font-medium">Konfigurasi, hapus atau terbitkan lowongan karir instansi mitra kampus.</p>
                            </div>
                            <span className="text-xs bg-amber-400/90 text-emerald-950 px-3 py-1.5 rounded-full border border-amber-300/60 font-bold shadow-sm self-start sm:self-center">Bursa Karir</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse whitespace-nowrap">
                                <thead>
                                    <tr className="bg-emerald-50/70 text-emerald-950 text-[11px] uppercase font-extrabold border-b-2 border-amber-300/70" style={{ fontFamily: fontDisplay, letterSpacing: '0.08em' }}>
                                        <th className="p-5">Posisi & Instansi</th>
                                        <th className="p-5">Lokasi & Mekanisme</th>
                                        <th className="p-5">Deskripsi Singkat</th>
                                        <th className="p-5">Saluran Kontak</th>
                                        <th className="p-5 text-center">Aksi Operasi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                                    {lowongans && lowongans.length > 0 ? lowongans.map((kerja) => (
                                        <tr key={kerja.id} className="hover:bg-amber-50/30 transition-colors duration-200">
                                            <td className="p-5">
                                                <div className="font-bold text-emerald-950 text-base" style={{ fontFamily: fontDisplay }}>{kerja.posisi}</div>
                                                <div className="text-xs text-emerald-700 font-bold mt-1 bg-emerald-50 px-2 py-0.5 rounded inline-block">{kerja.perusahaan}</div>
                                            </td>
                                            <td className="p-5">
                                                <div className="font-semibold text-slate-800">{kerja.lokasi}</div>
                                                <span className="text-[10px] bg-white text-amber-700 border border-amber-200 font-bold px-2 py-1 rounded-md mt-1 inline-block shadow-sm">{kerja.tipe_pekerjaan}</span>
                                            </td>
                                            <td className="p-5 max-w-xs truncate text-slate-500 text-xs font-medium">{kerja.deskripsi}</td>
                                            <td className="p-5 text-xs font-semibold text-emerald-800 bg-slate-50 rounded-lg tabular-nums" style={{ fontFamily: fontData }}>{kerja.kontak}</td>
                                            <td className="p-5">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() => handleEditLowongan(kerja)}
                                                        className="bg-amber-500 hover:bg-amber-600 text-white text-xs px-4 py-2 rounded-lg font-bold transition-all duration-200 shadow-sm hover:shadow-md">
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleHapusLowongan(kerja.id, kerja.posisi)}
                                                        className="bg-rose-500 hover:bg-rose-600 text-white text-xs px-4 py-2 rounded-lg font-bold transition-all duration-200 shadow-sm hover:shadow-md">
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="5" className="p-12 text-center">
                                                <p className="text-slate-400 font-medium text-sm">Belum ada informasi lowongan kerja aktif saat ini.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            {/* ================= AKHIR WRAPPER BACKGROUND HALAMAN ================= */}

            {/* ================= MODAL LOWONGAN ================= */}
            {modalLowongan && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 transition-all" style={{ fontFamily: fontBody }}>
                    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-xl overflow-hidden transform transition-all">
                        <div className="p-6 border-b border-amber-200/60 bg-gradient-to-r from-emerald-50 to-amber-50">
                            <h3 className="font-extrabold text-lg text-emerald-950 tracking-wide flex items-center gap-2" style={{ fontFamily: fontDisplay }}>
                                {isEdit ? '✏️ Perbarui Informasi Lowongan' : '💼 Terbitkan Lowongan Kerja Baru'}
                            </h3>
                        </div>
                        <form onSubmit={submitLowongan} className="p-6 space-y-5">
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Posisi Pekerjaan</label>
                                    <input type="text" value={dataL.posisi} onChange={e => setDataL('posisi', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Contoh: IT Support" />
                                    {errorsL.posisi && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsL.posisi}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Nama Instansi</label>
                                    <input type="text" value={dataL.perusahaan} onChange={e => setDataL('perusahaan', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Contoh: PT. Sumber Makmur" />
                                    {errorsL.perusahaan && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsL.perusahaan}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Penempatan Lokasi</label>
                                    <input type="text" value={dataL.lokasi} onChange={e => setDataL('lokasi', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Contoh: Palembang, Sumsel" />
                                    {errorsL.lokasi && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsL.lokasi}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Tipe Waktu Kerja</label>
                                    <select value={dataL.tipe_pekerjaan} onChange={e => setDataL('tipe_pekerjaan', e.target.value)} className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm shadow-sm transition-all">
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Freelance">Freelance</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Saluran Kontak</label>
                                <input type="text" value={dataL.kontak} onChange={e => setDataL('kontak', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Nomor WA, Email resmi, atau Link pendaftaran" />
                                {errorsL.kontak && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsL.kontak}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Rincian & Kualifikasi</label>
                                <textarea value={dataL.deskripsi} onChange={e => setDataL('deskripsi', e.target.value)} required rows="3" className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Tulis rincian syarat pelamar disini..."></textarea>
                                {errorsL.deskripsi && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsL.deskripsi}</p>}
                            </div>
                            <div className="flex justify-end gap-3 pt-5 border-t border-slate-100">
                                <button type="button" onClick={() => setModalLowongan(false)} className="px-5 py-2.5 text-sm text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl font-bold transition-all shadow-sm">Batal</button>
                                <button type="submit" disabled={processingL} className="px-6 py-2.5 text-sm text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl font-bold transition-all shadow-md hover:shadow-lg focus:ring-4 focus:ring-amber-400/40 disabled:opacity-50 disabled:cursor-not-allowed">
                                    {processingL ? 'Menyimpan...' : 'Simpan Berkas'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ================= MODAL TAMBAH / EDIT ALUMNI ================= */}
            {modalAlumni && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 transition-all" style={{ fontFamily: fontBody }}>
                    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-2xl overflow-hidden transform transition-all">
                        <div className="p-6 border-b border-amber-200/60 bg-gradient-to-r from-emerald-50 to-amber-50">
                            <h3 className="font-extrabold text-lg text-emerald-950 tracking-wide flex items-center gap-2" style={{ fontFamily: fontDisplay }}>
                                {isEditAlumni ? '✏️ Koreksi Informasi Alumni' : '👥 Registrasikan Rekam Data Alumni'}
                            </h3>
                        </div>
                        <form onSubmit={submitAlumni} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Nama Lengkap Alumni</label>
                                    <input type="text" value={dataA.nama} onChange={e => setDataA('nama', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Contoh: Budi Santoso" />
                                    {errorsA.nama && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.nama}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">NIM</label>
                                    <input type="text" value={dataA.nim} onChange={e => setDataA('nim', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Nomor Induk Mahasiswa" />
                                    {errorsA.nim && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.nim}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">NIK</label>
                                    <input type="text" value={dataA.nik} onChange={e => setDataA('nik', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Nomor Induk Kependudukan" />
                                    {errorsA.nik && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.nik}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Fakultas</label>
                                    <select
                                        value={dataA.fakultas}
                                        onChange={e => {
                                            const fakultasBaru = e.target.value;
                                            // Ganti fakultas -> prodi lama kemungkinan tidak valid lagi, reset supaya tidak menyimpan kombinasi salah
                                            setDataA('fakultas', fakultasBaru);
                                            setDataA('program_studi', '');
                                        }}
                                        required
                                        className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm shadow-sm transition-all"
                                    >
                                        <option value="">Pilih Fakultas</option>
                                        {DAFTAR_FAKULTAS.map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                    {errorsA.fakultas && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.fakultas}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Program Studi</label>
                                    <select
                                        value={dataA.program_studi}
                                        onChange={e => setDataA('program_studi', e.target.value)}
                                        required
                                        disabled={!dataA.fakultas}
                                        className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm shadow-sm transition-all disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed"
                                    >
                                        <option value="">{dataA.fakultas ? 'Pilih Program Studi' : 'Pilih Fakultas dahulu'}</option>
                                        {(STRUKTUR_FAKULTAS[dataA.fakultas] || []).map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                    {errorsA.program_studi && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.program_studi}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Tahun Lulus</label>
                                    <input
                                        type="number"
                                        value={dataA.tahun_lulus}
                                        onChange={e => setDataA('tahun_lulus', e.target.value)}
                                        required
                                        min="1990"
                                        max="2100"
                                        className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all"
                                        placeholder="Contoh: 2024"
                                    />
                                    {errorsA.tahun_lulus && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.tahun_lulus}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Nomor HP Aktif</label>
                                    <input type="text" value={dataA.no_hp} onChange={e => setDataA('no_hp', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Contoh: 08123456789" />
                                    {errorsA.no_hp && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.no_hp}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Domisili (Kota Saat Ini)</label>
                                    <input type="text" value={dataA.domisili} onChange={e => setDataA('domisili', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Contoh: Jakarta Selatan" />
                                    {errorsA.domisili && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.domisili}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Nama Orang Tua / Wali</label>
                                    <input type="text" value={dataA.nama_orang_tua} onChange={e => setDataA('nama_orang_tua', e.target.value)} required className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Nama ayah/ibu/wali" />
                                    {errorsA.nama_orang_tua && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.nama_orang_tua}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Alamat Lengkap</label>
                                <textarea value={dataA.alamat} onChange={e => setDataA('alamat', e.target.value)} required rows="2" className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm placeholder-slate-300 shadow-sm transition-all" placeholder="Alamat asal/rumah..."></textarea>
                                {errorsA.alamat && <p className="text-xs text-rose-600 font-semibold mt-1">{errorsA.alamat}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Status Pekerjaan / Karir</label>
                                <select value={dataA.status_kerja} onChange={e => setDataA('status_kerja', e.target.value)} className="w-full rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-sm shadow-sm transition-all">
                                    <option value="Belum Bekerja">Belum Bekerja</option>
                                    <option value="Bekerja">Bekerja</option>
                                    <option value="Wiraswasta">Wiraswasta</option>
                                    <option value="Studi Lanjut">Studi Lanjut</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-3 pt-5 border-t border-slate-100">
                                <button type="button" onClick={() => setModalAlumni(false)} className="px-5 py-2.5 text-sm text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl font-bold transition-all shadow-sm">Batal</button>
                                <button type="submit" disabled={processingA} className="px-6 py-2.5 text-sm text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl font-bold transition-all shadow-md hover:shadow-lg focus:ring-4 focus:ring-amber-400/40 disabled:opacity-50 disabled:cursor-not-allowed">
                                    {processingA ? 'Menyimpan...' : (isEditAlumni ? 'Simpan Perubahan' : 'Daftarkan Alumni')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}