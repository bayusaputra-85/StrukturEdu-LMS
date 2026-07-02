import React, { useState, useEffect } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Info } from 'lucide-react';

const STATUS_CONFIG = {
    locked: {
        label: '🔒 Terkunci',
        classes: 'bg-brand-locked/10 text-brand-locked border-brand-locked/20',
    },
    unlocked: {
        label: '📖 Dipelajari',
        classes: 'bg-brand-teal/10 text-brand-teal border-brand-teal/20 animate-pulse',
    },
    submitted: {
        label: '📤 Menunggu Nilai',
        classes: 'bg-brand-teal/10 text-brand-teal border-brand-teal/20',
    },
    graded: {
        label: '✅ Selesai',
        classes: 'bg-brand-sage/10 text-brand-sage border-brand-sage/20',
    },
};

export default function SiswaDashboard({ chapters = [], stats = {} }) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [activeTooltip, setActiveTooltip] = useState(null);
    const totalChapters = chapters.length;
    const gradedCount = stats.completed_count || 0;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (activeTooltip) {
                if (!event.target.closest('.info-tooltip-btn') && !event.target.closest('.info-tooltip-box')) {
                    setActiveTooltip(null);
                }
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [activeTooltip]);

    const statsCards = [
        {
            name: 'Bab Selesai',
            value: `${stats.completed_count || 0} Bab`,
            detail: 'Telah lulus KKM (70)',
            icon: (
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            bg: 'bg-emerald-50'
        },
        {
            name: 'Sedang Dipelajari',
            value: stats.active_chapter ? `Bab ${stats.active_chapter.order_number}` : 'Semua Selesai',
            detail: stats.active_chapter ? stats.active_chapter.title : 'Selamat! Kelas tuntas.',
            icon: (
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            bg: 'bg-blue-50'
        },
        {
            name: 'Tugas Dikirim',
            value: `${stats.submitted_count || 0} Tugas`,
            detail: 'Total percobaan terbaru',
            icon: (
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                </svg>
            ),
            bg: 'bg-indigo-50'
        },
        {
            name: 'Rata-rata Nilai',
            value: stats.average_score !== undefined ? `${stats.average_score} / 100` : '0 / 100',
            detail: stats.average_score >= 70 ? 'Di atas batas KKM (70)' : 'Di bawah batas KKM (70)',
            icon: (
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            bg: 'bg-amber-50'
        }
    ];

    return (
        <AppLayout>
            <Head title="Siswa Dashboard" />

            <div className="space-y-6">
                {/* Welcome Card */}
                <div className="bg-gradient-to-r from-brand-navy to-brand-teal text-white rounded-2xl p-6 md:p-8 shadow-xl shadow-purple-950/10 relative overflow-hidden border border-purple-950/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="relative z-10 space-y-2 max-w-xl">
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Siswa Kelas XI DPIB</span>
                        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Halo, {user?.name}!</h2>
                        <p className="text-slate-200 text-sm md:text-base mb-4">
                            Semangat belajar hari ini! Selesaikan tugas setiap bab secara berurutan untuk membuka materi berikutnya. Konsultasikan gambar Anda kepada guru pendamping.
                        </p>

                        {/* Progress bar overall */}
                        {totalChapters > 0 && (
                            <div className="mt-6 pt-4 border-t border-white/10 max-w-md">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs text-blue-200 font-bold">Progres Keseluruhan</span>
                                    <span className="text-xs font-bold text-white">{gradedCount}/{totalChapters} Bab Tuntas</span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                                    <div
                                        className="bg-brand-teal h-2.5 rounded-full transition-all duration-700 animate-shimmer-progress"
                                        style={{ width: `${(gradedCount / totalChapters) * 100}%` }}
                                    />
                                </div>
                            </div>
                        )}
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

                {/* Progress Overview */}
                <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div>
                            <h3 className="font-bold text-slate-800 text-lg">Alur Belajar DPIB (AutoCAD & Konstruksi)</h3>
                            <p className="text-xs text-slate-400 mt-0.5 font-medium">Selesaikan bab sebelumnya untuk membuka bab selanjutnya</p>
                        </div>
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">Materi Berurutan</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {chapters.map((bab, index) => {
                            const config = STATUS_CONFIG[bab.status] || STATUS_CONFIG.locked;
                            const prevBab = index > 0 ? chapters[index - 1] : null;
                            const prevBabNumber = prevBab ? prevBab.order_number : '';
                            const prevBabTitle = prevBab ? prevBab.title : '';

                            return (
                                <div
                                    key={bab.id}
                                    className={`p-5 rounded-2xl border relative hover:scale-[1.02] hover:shadow-md transition-all duration-300 ease-in-out ${
                                        bab.status === 'graded'
                                            ? 'border-brand-sage/20 bg-brand-sage/10'
                                            : bab.status === 'submitted'
                                            ? 'border-brand-teal/20 bg-brand-teal/5 shadow-sm shadow-brand-teal/5'
                                            : bab.status === 'unlocked'
                                            ? 'border-brand-teal/20 bg-brand-teal/5 shadow-sm shadow-brand-teal/5'
                                            : 'border-slate-100 bg-slate-50/30 opacity-70'
                                    }`}
                                >
                                    {bab.status === 'locked' && (
                                        <>
                                            <button 
                                                type="button"
                                                className="info-tooltip-btn absolute top-3 right-3 w-5 h-5 rounded-full bg-brand-locked/20 text-brand-locked flex items-center justify-center hover:bg-brand-locked/30 transition-colors z-10"
                                                onClick={(e) => { e.stopPropagation(); setActiveTooltip(activeTooltip === bab.id ? null : bab.id) }}
                                            >
                                                <Info size={12} />
                                            </button>
                                            <div className={`info-tooltip-box absolute top-8 right-0 z-50 w-64 p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-xs text-gray-700 font-normal ${
                                                activeTooltip === bab.id
                                                    ? 'opacity-100 translate-y-0 transition-all duration-300 ease-out transform'
                                                    : 'opacity-0 -translate-y-2 pointer-events-none transition-all duration-300 ease-in transform'
                                            }`}>
                                                <p>Untuk membuka bab ini, selesaikan dan dapatkan nilai kelulusan (≥KKM) pada <strong>Bab {prevBabNumber}: {prevBabTitle}</strong> terlebih dahulu.</p>
                                            </div>
                                        </>
                                    )}

                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-3.5">
                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-sm ${
                                                bab.status === 'graded'
                                                    ? 'bg-brand-sage text-white shadow-brand-sage/20'
                                                    : bab.status === 'submitted'
                                                    ? 'bg-brand-teal text-white shadow-brand-teal/20'
                                                    : bab.status === 'unlocked'
                                                    ? 'bg-brand-teal text-white shadow-brand-teal/20'
                                                    : 'bg-brand-locked/30 text-brand-locked'
                                            }`}>
                                                {bab.order_number}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 text-sm leading-snug">{bab.title}</h4>
                                                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">{bab.description}</p>
                                            </div>
                                        </div>

                                        {/* Status Badge */}
                                        <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full shrink-0 ${config.classes}`}>
                                            {config.label}
                                        </span>
                                    </div>

                                    {/* Action Buttons */}
                                    {bab.status !== 'locked' && (
                                        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
                                            <Link
                                                href={`/siswa/chapters/${bab.id}`}
                                                className={`py-1.5 px-4 rounded-lg text-xs font-bold transition-all duration-150 ${
                                                    bab.status === 'graded'
                                                        ? 'border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white'
                                                        : 'bg-brand-teal hover:bg-brand-teal/80 text-white shadow-md shadow-brand-teal/10'
                                                }`}
                                            >
                                                {bab.status === 'graded' ? 'Review Materi' : 'Mulai Belajar'}
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
