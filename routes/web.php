<?php

use App\Http\Controllers\ProfileController;
use App\Models\Alumni;
use App\Models\Lowongan;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ==========================================
// Rute Publik (Halaman Utama Sistem Alumni)
// ==========================================
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin'       => Route::has('login'),
        'canRegister'    => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion'     => PHP_VERSION,
        'lowongans'      => Lowongan::latest()->get(),
        'totalAlumni'    => Alumni::count(),
    ]);
});

Route::get('/pendataan-alumni', function () {
    return Inertia::render('FormRegistrasi');
})->name('pendataan.index');

Route::post('/pendataan-alumni', function (Request $request) {
    $validasi = $request->validate([
        'nim'            => 'required|string|max:50|unique:alumni,nim', // Pastikan tabel 'alumni'
        'nama'           => 'required|string|max:255',
        'program_studi'  => 'required|string|max:255', // Kolom Baru
        'fakultas'       => 'required|string|max:255', // Kolom Baru
        'tahun_lulus'    => 'required|digits:4|integer', // Kolom Baru
        'nik'            => 'required|string|max:50',
        'domisili'       => 'required|string|max:255',
        'alamat'         => 'required|string',
        'no_hp'          => 'required|string|max:20',
        'nama_orang_tua' => 'required|string|max:255',
    ]);

    Alumni::create(array_merge($validasi, ['status_kerja' => 'Belum Bekerja']));

    return redirect('/')->with('success', 'Data pendaftaran Yudisium Anda berhasil disimpan!');
})->name('pendataan.store');

// ========================================================
// Jembatan Pengalihan Dashboard Utama (Pintu Masuk)
// ========================================================
Route::get('/dashboard', function () {
    // Jika Admin, lempar ke URL /admin/dashboard
    if (auth()->user()->is_admin) {
        return redirect()->route('admin.dashboard');
    }
    // Jika Alumni, lempar ke URL /alumni/dashboard
    return redirect()->route('alumni.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// ==========================================
// Rute Terproteksi Alumni (Wajib Login)
// ==========================================
Route::middleware('auth')->group(function () {
    
    // RUTE BARU: Menampilkan Dashboard Alumni dengan URL /alumni/dashboard
    Route::get('/alumni/dashboard', function () {
        return Inertia::render('Alumni/Dashboard');
    })->name('alumni.dashboard');

    // --- 1. Kelola Akun (Bawaan Breeze) ---
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // --- 2. Kelola Profil Alumni ---
    Route::get('/profil-alumni', function (Request $request) {
        $alumni = Alumni::where('nama', $request->user()->name)->first();
        return Inertia::render('Alumni/Profile', ['alumniData' => $alumni]);
    })->name('profil.alumni');

    Route::post('/profil-alumni', function (Request $request) {
        $validasi = $request->validate([
            'nim'             => 'required|string|max:50',
            'program_studi'   => 'required|string|max:255', // Kolom Baru
            'fakultas'        => 'required|string|max:255', // Kolom Baru
            'tahun_lulus'     => 'required|digits:4|integer', // Kolom Baru
            'nik'             => 'required|string|max:50',
            'domisili'        => 'required|string|max:255',
            'alamat'          => 'required|string',
            'no_hp'           => 'required|string|max:20',
            'nama_orang_tua'  => 'required|string|max:255',
            'status_kerja'    => 'required|string',
            'nama_perusahaan' => 'nullable|string|max:255',
            'posisi'          => 'nullable|string|max:255',
        ]);

        Alumni::updateOrCreate(['nama' => $request->user()->name], $validasi);
        return redirect()->back();
    });

    // --- 3. Bursa Karir (Posting Lowongan) ---
    Route::get('/posting-lowongan', function () {
        return Inertia::render('Alumni/PostingLowongan');
    })->name('lowongan.create');

    Route::post('/posting-lowongan', function (Request $request) {
        $validasi = $request->validate([
            'posisi'         => 'required|string|max:255',
            'perusahaan'     => 'required|string|max:255',
            'lokasi'         => 'required|string|max:255',
            'tipe_pekerjaan' => 'required|string',
            'deskripsi'      => 'required|string',
            'kontak'         => 'required|string|max:255',
        ]);

        Lowongan::create(array_merge($validasi, ['user_id' => $request->user()->id]));
        return redirect('/'); 
    })->name('lowongan.store');
});

// ========================================================
// Rute Khusus Administrator (Wajib Login & Status Admin)
// ========================================================
Route::middleware(['auth', 'admin'])->group(function () {
    
    Route::get('/admin/dashboard', function () {
        return Inertia::render('Admin/Dashboard', [
            'lowongans'     => Lowongan::latest()->get(),
            'alumnis'       => Alumni::latest()->get(),
            'totalAlumni'   => Alumni::count(),
            'totalLowongan' => Lowongan::count()
        ]);
    })->name('admin.dashboard');

    // --- CRUD LOWONGAN OLEH ADMIN ---
    Route::post('/admin/lowongan', function (Request $request) {
        $validasi = $request->validate([
            'posisi'         => 'required|string|max:255',
            'perusahaan'     => 'required|string|max:255',
            'lokasi'         => 'required|string|max:255',
            'tipe_pekerjaan' => 'required|string',
            'deskripsi'      => 'required|string',
            'kontak'         => 'required|string|max:255',
        ]);
        Lowongan::create(array_merge($validasi, ['user_id' => $request->user()->id]));
        return redirect()->back();
    })->name('admin.lowongan.store');

    Route::put('/admin/lowongan/{lowongan}', function (Request $request, Lowongan $lowongan) {
        $validasi = $request->validate([
            'posisi'         => 'required|string|max:255',
            'perusahaan'     => 'required|string|max:255',
            'lokasi'         => 'required|string|max:255',
            'tipe_pekerjaan' => 'required|string',
            'deskripsi'      => 'required|string',
            'kontak'         => 'required|string|max:255',
        ]);
        $lowongan->update($validasi);
        return redirect()->back();
    })->name('admin.lowongan.update');

    Route::delete('/admin/lowongan/{lowongan}', function (Lowongan $lowongan) {
        $lowongan->delete();
        return redirect()->back();
    })->name('admin.lowongan.destroy');

    // --- CRUD ALUMNI OLEH ADMIN ---
    Route::post('/admin/alumni', function (Request $request) {
        $validasi = $request->validate([
            'nama'            => 'required|string|max:255',
            'nim'             => 'required|string|max:50|unique:alumni,nim',
            'program_studi'   => 'required|string|max:255', // Kolom Baru
            'fakultas'        => 'required|string|max:255', // Kolom Baru
            'tahun_lulus'     => 'required|digits:4|integer', // Kolom Baru
            'nik'             => 'required|string|max:50',
            'domisili'        => 'required|string',
            'alamat'          => 'required|string',
            'no_hp'           => 'required|string|max:20',
            'nama_orang_tua'  => 'required|string|max:255',
            'status_kerja'    => 'required|string',
        ]);
        Alumni::create($validasi);
        return redirect()->back();
    })->name('admin.alumni.store');

    Route::put('/admin/alumni/{alumni}', function (Request $request, Alumni $alumni) {
        $validasi = $request->validate([
            'nama'            => 'required|string|max:255',
            'nim'             => "required|string|max:50|unique:alumni,nim,{$alumni->id}",
            'program_studi'   => 'required|string|max:255', // Kolom Baru
            'fakultas'        => 'required|string|max:255', // Kolom Baru
            'tahun_lulus'     => 'required|digits:4|integer', // Kolom Baru
            'nik'             => 'required|string|max:50',
            'domisili'        => 'required|string',
            'alamat'          => 'required|string',
            'no_hp'           => 'required|string|max:20',
            'nama_orang_tua'  => 'required|string|max:255',
            'status_kerja'    => 'required|string',
        ]);
        $alumni->update($validasi);
        return redirect()->back();
    })->name('admin.alumni.update');

    // Mencegah error duplikasi NIM saat admin update data alumni yang sama
    Route::delete('/admin/alumni/{alumni}', function (Alumni $alumni) {
        $alumni->delete();
        return redirect()->back();
    })->name('admin.alumni.destroy');
});

require __DIR__.'/auth.php';