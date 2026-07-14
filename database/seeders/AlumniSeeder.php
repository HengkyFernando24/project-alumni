<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class AlumniSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Membuat Akun Contoh Alumni (Hengky) sesuai kriteria login wawancara
        User::create([
            'name' => 'hengky',
            'email' => 'hengky@unuha.ac.id', 
            'password' => bcrypt('20041024'), // Password format tanggal lahir
            'is_admin' => false, // Akun alumni biasa
        ]);
    }
}