<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        // Pastikan record admin di database sesuai dengan input login Anda
        User::updateOrCreate(
            ['email' => 'admin'], // Menggunakan 'admin' sebagai string login utama Anda
            [
                'name'      => 'Admin Utama UNUHA',
                'password'  => bcrypt('admin123'), // Sesuai password gambar: admin123
                'is_admin'  => true,
            ]
        );
    }
}