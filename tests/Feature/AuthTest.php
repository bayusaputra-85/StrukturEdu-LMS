<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('halaman login dapat ditampilkan', function () {
    $response = $this->get('/login');
    $response->assertStatus(200);
});

test('admin dapat login dan diredirect ke dashboard admin', function () {
    $admin = User::factory()->create([
        'role' => 'admin',
        'is_active' => true,
    ]);

    $response = $this->post('/login', [
        'email' => $admin->email,
        'password' => 'password',
    ]);

    $response->assertRedirect('/admin/dashboard');
    $this->assertAuthenticatedAs($admin);
});

test('guru dapat login dan diredirect ke dashboard guru', function () {
    $guru = User::factory()->create([
        'role' => 'guru',
        'is_active' => true,
    ]);

    $response = $this->post('/login', [
        'email' => $guru->email,
        'password' => 'password',
    ]);

    $response->assertRedirect('/guru/dashboard');
    $this->assertAuthenticatedAs($guru);
});

test('siswa dapat login dan diredirect ke dashboard siswa', function () {
    $siswa = User::factory()->create([
        'role' => 'siswa',
        'is_active' => true,
    ]);

    $response = $this->post('/login', [
        'email' => $siswa->email,
        'password' => 'password',
    ]);

    $response->assertRedirect('/siswa/dashboard');
    $this->assertAuthenticatedAs($siswa);
});

test('pengguna tidak aktif tidak dapat login', function () {
    $user = User::factory()->create([
        'is_active' => false,
    ]);

    $response = $this->post('/login', [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $response->assertSessionHasErrors('email');
    $this->assertGuest();
});

test('pengguna tidak terautentikasi diredirect ke login saat mengakses dashboard', function () {
    $response = $this->get('/guru/dashboard');
    $response->assertRedirect('/login');
});

test('siswa tidak dapat mengakses dashboard guru', function () {
    $siswa = User::factory()->create([
        'role' => 'siswa',
        'is_active' => true,
    ]);

    $response = $this->actingAs($siswa)->get('/guru/dashboard');
    $response->assertStatus(403);
});

test('guru tidak dapat mengakses dashboard admin', function () {
    $guru = User::factory()->create([
        'role' => 'guru',
        'is_active' => true,
    ]);

    $response = $this->actingAs($guru)->get('/admin/dashboard');
    $response->assertStatus(403);
});

test('pengguna dapat logout', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/logout');

    $response->assertRedirect('/login');
    $this->assertGuest();
});
