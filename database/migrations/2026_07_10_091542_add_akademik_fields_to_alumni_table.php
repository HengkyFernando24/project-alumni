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
        Schema::table('alumni', function (Blueprint $table) {
            // Menambahkan kolom setelah 'nim' agar strukturnya rapi
            $table->string('program_studi')->nullable()->after('nim');
            $table->string('fakultas')->nullable()->after('program_studi');
            $table->year('tahun_lulus')->nullable()->after('fakultas');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('alumni', function (Blueprint $table) {
            $table->dropColumn(['program_studi', 'fakultas', 'tahun_lulus']);
        });
    }
};