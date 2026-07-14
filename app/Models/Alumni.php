<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Alumni extends Model
{
    use HasFactory;

    // Menentukan nama tabel secara eksplisit (karena kata 'alumni' tidak mengikuti standar jamak bahasa Inggris 's')
    protected $table = 'alumni';

    // Mendaftarkan kolom yang diizinkan untuk diisi secara massal (Mass Assignment)
    protected $fillable = [
        'nim',
        'nama',
        'program_studi', // Kolom Baru
        'fakultas',      // Kolom Baru
        'tahun_lulus',   // Kolom Baru
        'nik',
        'domisili',
        'alamat',
        'no_hp',
        'nama_orang_tua',
        'status_kerja',
        'nama_perusahaan',
        'posisi',
        'sk_penugasan',
    ];
}