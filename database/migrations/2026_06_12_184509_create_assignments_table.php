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
        Schema::create('assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chapter_id')->unique()->constrained('chapters')->cascadeOnDelete();
            $table->string('title', 200);
            $table->text('description');
            $table->dateTime('deadline')->nullable();
            $table->integer('max_file_size')->unsigned()->default(51200); // 50MB dalam KB
            $table->string('allowed_extensions', 200)->default('pdf,dwg,skp,zip,rar');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assignments');
    }
};
