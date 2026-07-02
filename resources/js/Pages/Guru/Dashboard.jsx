import React from 'react';
import AppLayout from '../../Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function GuruDashboard({ stats = {}, recentSubmissions = [] }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    const statsCards = [
        {
            name: 'Bab Diajar',
            value: `${stats.total_chapters || 0} Bab`,
            detail: 'Topik Gambar Teknik',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        },
        {
            name: 'Total Siswa',
            value: `${stats.total_students || 0} Siswa`,
            detail: 'Siswa Aktif Terdaftar',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        },
        {
            name: 'Belum Dinilai',
            value: `${stats.pending_grading_count || 0} Tugas`,
            detail: 'Memerlukan grading',
            icon: (
                <svg className="w-6 h-6 text-brand-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            ),
            bg: 'bg-brand-amber/10'
        },
        {
            name: 'Avg. Kelulusan',
            value: `${stats.passing_rate || 0}%`,
            detail: 'Nilai di atas KKM (70)',
            icon: (
                <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            bg: 'bg-brand-teal/10'
        }
    ];

    return (
        <AppLayout>
            <Head title="Guru Dashboard" />

            <div className="space-y-6">
                {/* Welcome Card */}
                <div className="bg-brand-navy-medium text-white rounded-2xl p-6 md:p-8 shadow-xl shadow-emerald-950/10 relative overflow-hidden border border-emerald-950/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="relative z-10 space-y-2 max-w-xl">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Pengajar DPIB</span>
                        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Halo Guru, {user?.name}!</h2>
                        <p className="text-emerald-100/90 text-sm md:text-base">
                            Selamat mengajar! Panel ini memungkinkan Anda untuk mengunggah modul materi AutoCAD & konstruksi, merilis lembar tugas, dan menilai hasil submission siswa secara real-time.
                        </p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statsCards.map((stat, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm shadow-slate-100 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.bg}`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.name}</p>
                                <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
                                <span className="text-[10.5px] font-semibold text-slate-500 mt-0.5 block leading-normal">{stat.detail}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Dashboard Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <h3 className="font-bold text-slate-800 text-lg">Tugas Siswa Terbaru yang Butuh Penilaian</h3>
                            <Link href={route('guru.grading.index')} className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Lihat Semua</Link>
                        </div>
                        <div className="overflow-x-auto">
                            {recentSubmissions.length === 0 ? (
                                <div className="text-center py-10 text-slate-400 text-sm font-semibold">
                                    Tidak ada tugas pending untuk dinilai.
                                </div>
                            ) : (
                                <table className="w-full text-left text-sm border-collapse">
                                    <thead>
                                        <tr className="border-b border-slate-100 text-slate-400 font-bold">
                                            <th className="py-3 px-2">Siswa</th>
                                            <th className="py-3 px-2">Tugas</th>
                                            <th className="py-3 px-2">Waktu Kirim</th>
                                            <th className="py-3 px-2 text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
                                        {recentSubmissions.map((sub) => (
                                            <tr key={sub.id}>
                                                <td className="py-4 px-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                                                            {sub.student_name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-slate-800">{sub.student_name}</p>
                                                            <span className="text-[10px] text-slate-400">NIS: {sub.student_nis}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-2">
                                                    <p className="font-semibold text-slate-800">{sub.assignment_title}</p>
                                                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">Bab {sub.chapter_order}</span>
                                                </td>
                                                <td className="py-4 px-2 text-xs text-slate-500">{sub.submitted_at_human}</td>
                                                <td className="py-4 px-2 text-right">
                                                    <Link href={route('guru.grading.index')} className="py-1.5 px-3 bg-brand-amber hover:bg-brand-amber/90 text-white rounded-lg text-xs font-bold transition-all duration-150 inline-block shadow-md shadow-brand-amber/20">
                                                        Buka
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* Quick Menu */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 h-fit">
                        <h3 className="font-bold text-slate-800 text-lg">Menu Cepat Guru</h3>
                        <div className="grid grid-cols-1 gap-3 pt-2">
                            <Link href={route('guru.chapters.create')} className="flex items-center gap-3 p-3 border border-slate-100 hover:border-emerald-100 hover:bg-emerald-50/20 rounded-xl transition-all duration-150 text-left group">
                                <span className="p-2 bg-emerald-50 group-hover:bg-emerald-100/60 rounded-lg text-emerald-600 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">Buat Bab Baru</h4>
                                    <p className="text-xs text-slate-400">Rilis topik pembelajaran baru</p>
                                </div>
                            </Link>
                            <Link href={route('guru.chapters.index')} className="flex items-center gap-3 p-3 border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/20 rounded-xl transition-all duration-150 text-left group">
                                <span className="p-2 bg-indigo-50 group-hover:bg-indigo-100/60 rounded-lg text-indigo-600 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">Kelola Materi</h4>
                                    <p className="text-xs text-slate-400">Unggah file PDF/Link materi baru</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
