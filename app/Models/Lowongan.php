<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lowongan extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'posisi',
        'perusahaan',
        'lokasi',
        'tipe_pekerjaan',
        'deskripsi',
        'kontak',
    ];

    // Relasi balik ke User (Alumni) jika dibutuhkan di kemudian hari
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}