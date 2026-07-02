import React from 'react';
import AppLayout from '../../Layouts/AppLayout';
import { Head, usePage } from '@inertiajs/react';

export default function AdminDashboard() {
    const { auth } = usePage().props;
    const user = auth?.user;

    // Statistik placeholder
    const stats = [
        {
            name: 'Total Siswa',
            value: '120',
            change: '+12% bln lalu',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        },
        {
            name: 'Total Guru',
            value: '8',
            change: '0% bln lalu',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        },
        {
            name: 'Bab & Materi',
            value: '4 Bab',
            change: '12 Materi total',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        },
        {
            name: 'Pengumpulan Tugas',
            value: '45',
            change: '10 butuh penilaian',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        }
    ];

    return (
        <AppLayout>
            <Head title="Admin Dashboard" />

            <div className="space-y-6">
                {/* Welcome Card */}
                <div className="bg-gradient-to-r from-brand-navy to-brand-navy-medium text-white rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden border border-blue-950/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="relative z-10 space-y-2 max-w-xl">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Overview Panel</span>
                        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Halo Admin, {user?.name}!</h2>
                        <p className="text-slate-300 text-sm md:text-base">
                            Selamat datang di panel kontrol StrukturEdu. Dari sini Anda bisa memantau statistik aktivitas pembelajaran, mengelola akun guru & siswa, serta merawat sistem.
                        </p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm shadow-slate-100 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.name}</p>
                                <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
                                <span className="text-[10.5px] font-semibold text-slate-500 mt-0.5 block">{stat.change}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Dashboard Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-slate-800 text-lg">Aktivitas Sistem Terakhir</h3>
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Live Update</span>
                        </div>
                        <div className="space-y-4 divide-y divide-slate-100 pt-2">
                            <div className="flex gap-4 pt-4 first:pt-0">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Akun baru siswa berhasil diimpor</p>
                                    <span className="text-xs text-slate-400">10 menit yang lalu · oleh System</span>
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Guru memperbarui modul Bab 3 (Menggambar Atap)</p>
                                    <span className="text-xs text-slate-400">1 jam yang lalu · oleh Budi Prasetyo</span>
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Database backup otomatis berhasil disimpan</p>
                                    <span className="text-xs text-slate-400">Hari ini pukul 00:00 · oleh Cron Job</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                        <h3 className="font-bold text-slate-800 text-lg">Menu Cepat Administrasi</h3>
                        <div className="grid grid-cols-1 gap-3 pt-2">
                            <button className="flex items-center gap-3 p-3 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 rounded-xl transition-all duration-150 text-left group">
                                <span className="p-2 bg-blue-50 group-hover:bg-blue-100/60 rounded-lg text-blue-600 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">Tambah Akun</h4>
                                    <p className="text-xs text-slate-400">Daftarkan Guru/Siswa baru</p>
                                </div>
                            </button>
                            <button className="flex items-center gap-3 p-3 border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/20 rounded-xl transition-all duration-150 text-left group">
                                <span className="p-2 bg-indigo-50 group-hover:bg-indigo-100/60 rounded-lg text-indigo-600 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0h-3m-9-4h.01M4 12h.01M4 16h.01M12 4h.01M16 4h.01M20 4h.01M20 8h.01M20 12h.01M20 16h.01M16 20h.01M12 20h.01M8 20h.01M4 20h.01" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">Backup & Restore</h4>
                                    <p className="text-xs text-slate-400">Ekspor dump SQL basis data</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
