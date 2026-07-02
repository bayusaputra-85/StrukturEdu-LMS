<?php

use App\Http\Controllers\Admin\DashboardController as AdminDashboard;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Guru\AssignmentController as GuruAssignmentController;
use App\Http\Controllers\Guru\ChapterController as GuruChapterController;
use App\Http\Controllers\Guru\DashboardController as GuruDashboard;
use App\Http\Controllers\Guru\GradingController as GuruGradingController;
use App\Http\Controllers\Guru\MaterialController as GuruMaterialController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Siswa\ChapterController as SiswaChapterController;
use App\Http\Controllers\Siswa\DashboardController as SiswaDashboard;
use App\Http\Controllers\Siswa\ProgressController as SiswaProgressController;
use App\Http\Controllers\Siswa\SubmissionController as SiswaSubmissionController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

// Halaman utama: jika sudah login, redirect ke dashboard masing-masing. Jika belum, tampilkan login.
Route::get('/', [AuthController::class, 'showLogin'])->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'store']);
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    // Profile routes — semua role bisa akses (S3-C-05)
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::patch('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password');

    // Route penengah untuk dashboard umum yang akan meredirect sesuai role
    Route::get('/dashboard', function () {
        $user = Auth::user();

        return match ($user->role) {
            'admin' => redirect()->route('admin.dashboard'),
            'guru' => redirect()->route('guru.dashboard'),
            default => redirect()->route('siswa.dashboard'),
        };
    })->name('dashboard');

    // Admin Route Group
    Route::middleware('role:admin')
        ->prefix('admin')
        ->name('admin.')
        ->group(function () {
            Route::get('/dashboard', [AdminDashboard::class, 'index'])->name('dashboard');

            // User management (S2-C-03)
            Route::resource('users', AdminUserController::class)
                ->except(['show', 'destroy']);
            Route::patch('/users/{user}/toggle-active', [AdminUserController::class, 'toggleActive'])
                ->name('users.toggle-active');
        });

    // Guru Route Group
    Route::middleware('role:guru')
        ->prefix('guru')
        ->name('guru.')
        ->group(function () {
            Route::get('/dashboard', [GuruDashboard::class, 'index'])->name('dashboard');

            // Chapter CRUD (S2-B-03)
            Route::resource('chapters', GuruChapterController::class)
                ->except(['show']);

            // Grading routes (S3-B-03)
            Route::get('/grading', [GuruGradingController::class, 'index'])->name('grading.index');
            Route::get('/grading/{submission}', [GuruGradingController::class, 'show'])->name('grading.show');
            Route::patch('/grading/{submission}/grade', [GuruGradingController::class, 'grade'])->name('grading.grade');
            Route::post('/grading/bulk-grade', [GuruGradingController::class, 'bulkGrade'])->name('grading.bulk-grade');

            // Material routes (S2-B-06) — nested context di dalam chapter/edit
            Route::post('/chapters/{chapter}/materials', [GuruMaterialController::class, 'store'])
                ->name('materials.store');
            Route::put('/materials/{material}', [GuruMaterialController::class, 'update'])
                ->name('materials.update');
            Route::delete('/materials/{material}', [GuruMaterialController::class, 'destroy'])
                ->name('materials.destroy');

            // Assignment routes (S2-B-07)
            Route::post('/chapters/{chapter}/assignment', [GuruAssignmentController::class, 'store'])
                ->name('assignments.store');
            Route::put('/assignments/{assignment}', [GuruAssignmentController::class, 'update'])
                ->name('assignments.update');
        });

    // Siswa Route Group
    Route::middleware('role:siswa')
        ->prefix('siswa')
        ->name('siswa.')
        ->group(function () {
            Route::get('/dashboard', [SiswaDashboard::class, 'index'])->name('dashboard');

            // Daftar bab (tanpa middleware gating)
            Route::get('/chapters', [SiswaChapterController::class, 'index'])->name('chapters.index');

            // Detail bab (dengan middleware sequential locking)
            Route::get('/chapters/{chapter}', [SiswaChapterController::class, 'show'])
                ->middleware('check.chapter')
                ->name('chapters.show');

            // Pengiriman tugas & Unduh berkas (S3-A-03)
            Route::post('/assignments/{assignment}/submit', [SiswaSubmissionController::class, 'store'])
                ->name('submissions.store');
            Route::get('/submissions/{submission}/download', [SiswaSubmissionController::class, 'download'])
                ->name('submissions.download');

            // Progress belajar siswa (S3-A-04)
            Route::get('/progress', [SiswaProgressController::class, 'index'])
                ->name('progress.index');
        });
});
