import React from 'react';
import AppLayout from '../../Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import { FolderOpen } from 'lucide-react';

const STATUS_INFO = {
    locked: {
        label: 'Terkunci',
        icon: (
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
        ),
        classes: 'bg-slate-100 text-slate-500 border-slate-200',
        cardBorder: 'border-slate-200 bg-slate-50/40 opacity-70',
    },
    unlocked: {
        label: 'Dipelajari',
        icon: (
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        classes: 'bg-blue-100 text-blue-700 border-blue-200',
        cardBorder: 'border-blue-200 bg-blue-50/10 shadow-sm shadow-blue-50',
    },
    submitted: {
        label: 'Menunggu Nilai',
        icon: (
            <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
            </svg>
        ),
        classes: 'bg-amber-100 text-amber-700 border-amber-200',
        cardBorder: 'border-amber-200 bg-amber-50/20 shadow-sm shadow-amber-50',
    },
    graded: {
        label: 'Tuntas',
        icon: (
            <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        classes: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        cardBorder: 'border-emerald-200 bg-emerald-50/10 shadow-sm shadow-emerald-50',
    },
};

export default function ProgressPage({ chapters = [], stats = {} }) {
    return (
        <AppLayout>
            <Head title="Progress Belajar Saya" />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header Section */}
                <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-indigo-950/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 space-y-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">StrukturEdu</span>
                        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">Progres Belajar Anda</h1>
                        <p className="text-indigo-100/75 text-sm max-w-xl">
                            Pantau perolehan nilai dan kemajuan alur belajar Anda di sini. Pastikan seluruh bab berstatus tuntas (nilai &ge; 70 KKM) agar Anda dapat lulus dari kelas ini.
                        </p>
                    </div>
                </div>

                {/* Stats Panel */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Bab</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">{stats.total_chapters}</h3>
                        <span className="text-[9.5px] font-semibold text-slate-400 mt-0.5 block">Di Kurikulum</span>
                    </div>
                    <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bab Tuntas</p>
                        <h3 className="text-2xl font-bold text-emerald-600 mt-1">{stats.completed_chapters}</h3>
                        <span className="text-[9.5px] font-semibold text-emerald-500 mt-0.5 block">Lulus KKM</span>
                    </div>
                    <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sedang Berjalan</p>
                        <h3 className="text-2xl font-bold text-blue-600 mt-1">
                            {stats.unlocked_chapters + stats.submitted_chapters}
                        </h3>
                        <span className="text-[9.5px] font-semibold text-blue-500 mt-0.5 block">Aktif & Review</span>
                    </div>
                    <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rata-rata Nilai</p>
                        <h3 className="text-2xl font-bold text-amber-600 mt-1">{stats.average_score}</h3>
                        <span className="text-[9.5px] font-semibold text-amber-500 mt-0.5 block">KKM Batas: 70</span>
                    </div>
                </div>

                {/* Roadmap List */}
                <div className="space-y-4">
                    <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-1">Alur Pembelajaran</h2>

                    {chapters.length === 0 ? (
                        <div className="bg-white border border-slate-100 p-8 rounded-2xl text-center flex flex-col items-center justify-center text-slate-400 shadow-sm">
                            <FolderOpen size={64} className="text-slate-300 mb-4 stroke-[1.5]" />
                            <p className="font-bold text-slate-700 text-sm">Belum ada riwayat tugas</p>
                            <p className="text-xs text-slate-500 mt-1 max-w-sm">Mulai belajar bab pertama untuk membuat tugas pertama Anda!</p>
                        </div>
                    ) : (
                        <div className="space-y-4 relative before:absolute before:left-7 before:top-4 before:bottom-4 before:w-[2px] before:bg-slate-200">
                            {chapters.map((chapter, index) => {
                                const prog = chapter.progress;
                                const status = prog?.status || 'locked';
                                const info = STATUS_INFO[status];
                                const submission = chapter.latest_submission;

                                // Tentukan warna icon lingkaran berdasarkan status progres
                                let circleBg = 'bg-slate-200 text-slate-500';
                                if (status === 'graded') circleBg = 'bg-emerald-600 text-white';
                                else if (status === 'submitted') circleBg = 'bg-amber-500 text-white';
                                else if (status === 'unlocked') circleBg = 'bg-blue-600 text-white';

                                return (
                                    <div key={chapter.id} className="relative flex items-start gap-6 pl-14">
                                        {/* Timeline Circle */}
                                        <div className={`absolute left-3.5 top-2.5 w-7.5 h-7.5 rounded-full flex items-center justify-center font-bold text-xs shadow-sm z-10 -translate-x-1/2 ${circleBg}`}>
                                            {chapter.order_number}
                                        </div>

                                        {/* Card */}
                                        <div className={`flex-1 p-5 rounded-2xl border transition-all duration-200 ${info.cardBorder}`}>
                                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-100">
                                                <div>
                                                    <h3 className="font-bold text-slate-800 text-sm">{chapter.title}</h3>
                                                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{chapter.description}</p>
                                                </div>
                                                <span className={`inline-flex items-center gap-1.5 self-start text-[10px] font-bold border px-2.5 py-0.5 rounded-full ${info.classes}`}>
                                                    {info.icon}
                                                    {info.label}
                                                </span>
                                            </div>

                                            {/* Detil Tugas & Nilai */}
                                            {chapter.assignment ? (
                                                <div className="mt-3.5 space-y-2">
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                                        <div className="flex items-center gap-2">
                                                            <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                            </svg>
                                                            <span className="text-xs text-slate-700 font-semibold">{chapter.assignment.title}</span>
                                                        </div>

                                                        {submission ? (
                                                            <div className="flex items-center gap-2">
                                                                {submission.score !== null ? (
                                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                                                        submission.score >= 70
                                                                            ? 'bg-emerald-100 text-emerald-800'
                                                                            : 'bg-rose-100 text-rose-800'
                                                                    }`}>
                                                                        Nilai: {submission.score}/100
                                                                    </span>
                                                                ) : (
                                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                                                                        Menunggu Nilai
                                                                    </span>
                                                                )}
                                                                <span className="text-[10px] font-semibold text-slate-400">
                                                                        Percobaan ke-{submission.attempt_number}
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                                                                Belum Dikumpulkan
                                                            </span>
                                                        )}
                                                    </div>

                                                    {submission && submission.feedback && (
                                                        <div className="bg-amber-50/30 p-3 rounded-xl border border-amber-100/50 text-[11px] text-slate-600">
                                                            <span className="font-bold text-amber-800 block mb-0.5">Feedback Guru:</span>
                                                            <p className="italic font-medium">"{submission.feedback}"</p>
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <div className="mt-3.5 text-[11px] text-slate-400 italic">
                                                    Tidak ada tugas besar pada bab ini.
                                                </div>
                                            )}

                                            {/* Link Tombol Aksi */}
                                            {status !== 'locked' && (
                                                <div className="mt-4 flex justify-end">
                                                    <Link
                                                        href={`/siswa/chapters/${chapter.id}`}
                                                        className={`py-1.5 px-4 rounded-lg text-xs font-bold transition-all duration-150 ${
                                                            status === 'graded'
                                                                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200'
                                                        }`}
                                                    >
                                                        {status === 'graded' ? 'Review Pembelajaran' : 'Buka Halaman Bab'}
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
