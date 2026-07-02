<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Seed users: 1 admin, 1 guru, 5 siswa.
     */
    public function run(): void
    {
        // Admin
        User::create([
            'name' => 'Administrator',
            'email' => 'admin@strukturedu.test',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'nis_nip' => null,
            'is_active' => true,
        ]);

        // Guru
        User::create([
            'name' => 'Bapak Guru DPIB',
            'email' => 'guru@strukturedu.test',
            'password' => Hash::make('password'),
            'role' => 'guru',
            'nis_nip' => '198501012010011001',
            'is_active' => true,
        ]);

        // 5 Siswa
        $siswaData = [
            ['name' => 'Siswa Satu',   'email' => 'siswa1@strukturedu.test', 'nis_nip' => '2024001'],
            ['name' => 'Siswa Dua',    'email' => 'siswa2@strukturedu.test', 'nis_nip' => '2024002'],
            ['name' => 'Siswa Tiga',   'email' => 'siswa3@strukturedu.test', 'nis_nip' => '2024003'],
            ['name' => 'Siswa Empat',  'email' => 'siswa4@strukturedu.test', 'nis_nip' => '2024004'],
            ['name' => 'Siswa Lima',   'email' => 'siswa5@strukturedu.test', 'nis_nip' => '2024005'],
        ];

        foreach ($siswaData as $data) {
            User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => Hash::make('password'),
                'role' => 'siswa',
                'nis_nip' => $data['nis_nip'],
                'is_active' => true,
            ]);
        }
    }
}
