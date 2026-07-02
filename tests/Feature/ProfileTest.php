<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

// --- Helper factories ---

function makeUser(string $role = 'siswa', array $attrs = []): User
{
    return User::factory()->create(array_merge([
        'role'      => $role,
        'is_active' => true,
        'nis_nip'   => '123456',
    ], $attrs));
}

// --- Guest access ---

test('guest tidak dapat mengakses halaman profil', function () {
    $this->get(route('profile.show'))->assertRedirect(route('login'));
});

// --- Show ---

test('siswa dapat mengakses halaman profil', function () {
    $user = makeUser('siswa');
    $this->actingAs($user)->get(route('profile.show'))->assertSuccessful();
});

test('guru dapat mengakses halaman profil', function () {
    $user = makeUser('guru');
    $this->actingAs($user)->get(route('profile.show'))->assertSuccessful();
});

test('admin dapat mengakses halaman profil', function () {
    $user = makeUser('admin');
    $this->actingAs($user)->get(route('profile.show'))->assertSuccessful();
});

// --- Update profile ---

test('pengguna dapat memperbarui nama dan nis_nip', function () {
    $user = makeUser('siswa', ['name' => 'Nama Lama', 'nis_nip' => '000']);

    $response = $this->actingAs($user)->patch(route('profile.update'), [
        'name'    => 'Nama Baru',
        'nis_nip' => '99999',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('users', [
        'id'      => $user->id,
        'name'    => 'Nama Baru',
        'nis_nip' => '99999',
    ]);
});

test('validasi gagal jika nama kosong saat update profil', function () {
    $user = makeUser('siswa');

    $response = $this->actingAs($user)->patch(route('profile.update'), [
        'name'    => '',
        'nis_nip' => '123',
    ]);

    $response->assertSessionHasErrors(['name']);
});

test('validasi gagal jika nama melebihi 255 karakter', function () {
    $user = makeUser('siswa');

    $response = $this->actingAs($user)->patch(route('profile.update'), [
        'name'    => str_repeat('A', 256),
        'nis_nip' => '123',
    ]);

    $response->assertSessionHasErrors(['name']);
});

// --- Change password ---

test('pengguna dapat mengganti password dengan password lama yang benar', function () {
    $user = makeUser('siswa', ['password' => Hash::make('password_lama')]);

    $response = $this->actingAs($user)->patch(route('profile.password'), [
        'current_password'      => 'password_lama',
        'password'              => 'password_baru_123',
        'password_confirmation' => 'password_baru_123',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    // Verifikasi password benar-benar berubah di DB
    $this->assertTrue(Hash::check('password_baru_123', $user->fresh()->password));
});

test('gagal ganti password jika password lama salah', function () {
    $user = makeUser('siswa', ['password' => Hash::make('password_asli')]);

    $response = $this->actingAs($user)->patch(route('profile.password'), [
        'current_password'      => 'password_salah',
        'password'              => 'password_baru_123',
        'password_confirmation' => 'password_baru_123',
    ]);

    $response->assertSessionHasErrors(['current_password']);
});

test('gagal ganti password jika konfirmasi password tidak cocok', function () {
    $user = makeUser('siswa', ['password' => Hash::make('password_lama')]);

    $response = $this->actingAs($user)->patch(route('profile.password'), [
        'current_password'      => 'password_lama',
        'password'              => 'password_baru_123',
        'password_confirmation' => 'password_berbeda',
    ]);

    $response->assertSessionHasErrors(['password']);
});

test('gagal ganti password jika password baru kurang dari 8 karakter', function () {
    $user = makeUser('siswa', ['password' => Hash::make('password_lama')]);

    $response = $this->actingAs($user)->patch(route('profile.password'), [
        'current_password'      => 'password_lama',
        'password'              => 'abc',
        'password_confirmation' => 'abc',
    ]);

    $response->assertSessionHasErrors(['password']);
});
