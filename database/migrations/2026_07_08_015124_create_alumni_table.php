<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('alumni', function (Blueprint $table) {
            $table->id();
            $table->string('nim')->unique(); // NIM wajib [cite: 22]
            $table->string('nama'); // Nama alumni [cite: 21]
            $table->string('nik')->unique(); // NIK wajib [cite: 21]
            $table->string('domisili');
            $table->string('alamat'); // Alamat rumah [cite: 24]
            $table->date('tanggal_lahir')->nullable();
            $table->string('no_hp'); // Nomor HP [cite: 24]
            $table->string('nama_orang_tua'); // Nama orang tua/wali 

            // Data Pekerjaan
            $table->enum('status_kerja', ['Bekerja', 'Belum Bekerja'])->default('Belum Bekerja'); // Status [cite: 22]
            $table->string('nama_perusahaan')->nullable(); // PT tempat bekerja [cite: 22]
            $table->string('posisi')->nullable(); // Bagian/jabatan [cite: 29]
            $table->string('sk_penugasan')->nullable(); // Path file SK Penugasan jika ada [cite: 32]

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alumni');
    }
};
