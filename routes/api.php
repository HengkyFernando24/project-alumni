<?php

use App\Http\Controllers\Api\AlumniController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;

// ==========================================
// Rute Autentikasi (Mendapatkan & Menghapus Token)
// ==========================================

// Rute Login: Menghasilkan token Sanctum berdasarkan email/username & password
Route::post('/login', function (Request $request) {
    $request->validate([
        'email' => 'required', // Validasi 'required' saja (bukan 'email') agar bisa menerima string 'admin' dari seeder Anda
        'password' => 'required',
    ]);

    $user = User::where('email', $request->email)->first();

    // Validasi kecocokan user dan password
    if (! $user || ! Hash::check($request->password, $user->password)) {
        return response()->json([
            'message' => 'Kredensial yang Anda masukkan salah.'
        ], 401);
    }

    // Membuat token baru
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Login berhasil',
        'access_token' => $token,
        'token_type' => 'Bearer',
        'user' => $user
    ]);
});

// Rute Logout: Menghapus token yang sedang digunakan saat ini
Route::post('/logout', function (Request $request) {
    $request->user()->currentAccessToken()->delete();
    
    return response()->json([
        'message' => 'Logout berhasil, token telah dihapus.'
    ]);
})->middleware('auth:sanctum');


// ==========================================
// Info user yang sedang login (dipakai SPA/mobile untuk cek sesi)
// ==========================================
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// ==========================================
// Rute Publik (Tanpa Token)
// ==========================================
// Data alumni untuk ditampilkan di halaman publik (mis. Welcome page)
Route::get('/public-alumni', [AlumniController::class, 'index']);

// Pendaftaran alumni baru lewat API (setara pendataan.store di web.php)
Route::post('/alumni-baru', [AlumniController::class, 'store']);


// ==========================================
// Rute Alumni (Wajib Login)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    // TODO: di controller, pastikan hanya pemilik data yang boleh update
    // (cek $alumni->nama === $request->user()->name, atau lebih baik
    // tambahkan kolom user_id di tabel alumni untuk pencocokan yang solid)
    Route::put('/alumni/{alumni}', [AlumniController::class, 'update']);
});


// ==========================================
// Rute Khusus Administrator (Wajib Login & Harus Admin)
// ==========================================
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/alumni', [AlumniController::class, 'index']);
    Route::post('/alumni', [AlumniController::class, 'store']);
    Route::put('/alumni/{alumni}', [AlumniController::class, 'update']);
    Route::delete('/alumni/{alumni}', [AlumniController::class, 'destroy']);
});