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
        Schema::create('submissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assignment_id')->constrained('assignments')->restrictOnDelete();
            $table->foreignId('student_id')->constrained('users')->restrictOnDelete();
            $table->string('original_filename', 255);
            $table->string('stored_filename', 255); // UUID-based
            $table->string('file_path', 500);
            $table->integer('file_size')->unsigned(); // dalam KB
            $table->string('file_extension', 10);
            $table->tinyInteger('score')->unsigned()->nullable(); // 0-100
            $table->text('feedback')->nullable();
            $table->unsignedBigInteger('graded_by')->nullable();
            $table->foreign('graded_by')->references('id')->on('users')->nullOnDelete();
            $table->timestamp('graded_at')->nullable();
            $table->tinyInteger('attempt_number')->unsigned()->default(1);
            $table->boolean('is_latest')->default(true);
            $table->timestamp('submitted_at');
            $table->timestamps();

            $table->index(['student_id', 'assignment_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('submissions');
    }
};
