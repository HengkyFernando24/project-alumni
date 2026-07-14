<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Alumni;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AlumniController extends Controller
{
    /**
     * Daftar alumni.
     * - Diakses publik (tanpa login)   -> hanya field yang aman ditampilkan.
     * - Diakses admin (auth:sanctum+admin) -> field lengkap.
     */
    public function index(Request $request)
    {
        $isAdmin = $request->user() && $request->user()->is_admin;

        $alumni = Alumni::latest()->get();

        if (! $isAdmin) {
            // Sembunyikan data pribadi yang sensitif dari publik
            $alumni = $alumni->map(function ($a) {
                return [
                    'id'            => $a->id,
                    'nama'          => $a->nama,
                    'program_studi' => $a->program_studi,
                    'fakultas'      => $a->fakultas,
                    'tahun_lulus'   => $a->tahun_lulus,
                    'status_kerja'  => $a->status_kerja,
                    'nama_perusahaan' => $a->nama_perusahaan,
                    'posisi'        => $a->posisi,
                ];
            });
        }

        return response()->json([
            'total' => Alumni::count(),
            'data'  => $alumni,
        ]);
    }

    // Pendaftaran alumni baru (mis. dari form Yudisium / API eksternal)
    public function store(Request $request)
    {
        $validasi = $request->validate([
            'nim'            => 'required|string|max:50|unique:alumni,nim',
            'nama'           => 'required|string|max:255',
            'program_studi'  => 'required|string|max:255',
            'fakultas'       => 'required|string|max:255',
            'tahun_lulus'    => 'required|digits:4|integer',
            'nik'            => 'required|string|max:50',
            'domisili'       => 'required|string|max:255',
            'alamat'         => 'required|string',
            'no_hp'          => 'required|string|max:20',
            'nama_orang_tua' => 'required|string|max:255',
        ]);

        $alumni = Alumni::create(array_merge($validasi, [
            'status_kerja' => 'Belum Bekerja',
        ]));

        return response()->json([
            'message' => 'Data Anda berhasil disimpan! Terima kasih.',
            'data'    => $alumni,
        ], 201);
    }

    /**
     * Update data alumni.
     * Hanya boleh dilakukan oleh:
     *  - pemilik data (nama alumni cocok dengan user yang login), atau
     *  - admin.
     */
    public function update(Request $request, Alumni $alumni)
    {
        $isOwner = $alumni->nama === $request->user()->name;
        $isAdmin = (bool) $request->user()->is_admin;

        abort_unless($isOwner || $isAdmin, 403, 'Anda tidak berhak mengubah data alumni ini.');

        $validasi = $request->validate([
            'nim'             => ['required', 'string', 'max:50', Rule::unique('alumni', 'nim')->ignore($alumni->id)],
            'program_studi'   => 'required|string|max:255',
            'fakultas'        => 'required|string|max:255',
            'tahun_lulus'     => 'required|digits:4|integer',
            'nik'             => 'required|string|max:50',
            'domisili'        => 'required|string|max:255',
            'alamat'          => 'required|string',
            'no_hp'           => 'required|string|max:20',
            'nama_orang_tua'  => 'required|string|max:255',
            'status_kerja'    => 'required|string',
            'nama_perusahaan' => 'nullable|string|max:255',
            'posisi'          => 'nullable|string|max:255',
        ]);

        $alumni->update($validasi);

        return response()->json([
            'message' => 'Data alumni berhasil diperbarui!',
            'data'    => $alumni,
        ]);
    }

    // Hapus data alumni — hanya dipanggil lewat rute admin (sudah diproteksi middleware 'admin')
    public function destroy(Alumni $alumni)
    {
        $alumni->delete();

        return response()->json(['message' => 'Data alumni berhasil dihapus.']);
    }
}