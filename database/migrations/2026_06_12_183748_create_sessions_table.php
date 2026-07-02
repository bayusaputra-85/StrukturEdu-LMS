<?php

use Illuminate\Database\Migrations\Migration;

/**
 * Tabel sessions sudah dibuat oleh migration 0001_01_01_000000_create_users_table.
 * File ini sengaja dibiarkan kosong untuk menghindari duplikasi.
 */
return new class extends Migration
{
    public function up(): void
    {
        // Sessions table already created in 0001_01_01_000000_create_users_table
    }

    public function down(): void
    {
        // Sessions table dropped in 0001_01_01_000000_create_users_table
    }
};
