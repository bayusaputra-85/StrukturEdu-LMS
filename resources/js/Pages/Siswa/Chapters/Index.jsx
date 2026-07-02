import React, { useEffect, useState } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Info } from 'lucide-react';

const STATUS_CONFIG = {
    locked: {
        label: 'Terkunci',
        badgeClasses: 'bg-brand-locked/10 text-brand-locked border-brand-locked/20',
        cardClasses: 'border-slate-100 bg-slate-50/30 opacity-60',
        numberClasses: 'bg-slate-200 text-slate-400',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
        ),
    },
    unlocked: {
        label: 'Dipelajari',
        badgeClasses: 'bg-brand-teal/10 text-brand-teal border-brand-teal/20',
        cardClasses: 'border-blue-200 bg-blue-50/20 shadow-sm shadow-blue-50',
        numberClasses: 'bg-blue-600 text-white shadow-blue-200',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
    },
    submitted: {
        label: 'Menunggu Nilai',
        badgeClasses: 'bg-brand-teal/10 text-brand-teal border-brand-teal/20',
        cardClasses: 'border-amber-200 bg-amber-50/10',
        numberClasses: 'bg-amber-500 text-white shadow-amber-200',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        ),
    },
    graded: {
        label: 'Selesai & Dinilai',
        badgeClasses: 'bg-brand-sage/10 text-brand-sage border-brand-sage/20',
        cardClasses: 'border-emerald-100 bg-emerald-50/10',
        numberClasses: 'bg-emerald-600 text-white shadow-emerald-200',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
};

export default function ChaptersIndex() {
    const { chapters, flash } = usePage().props;
    const [flashError, setFlashError] = useState(flash?.error || null);
    const [activeTooltip, setActiveTooltip] = useState(null);

    useEffect(() => {
        if (flashError) {
            const timer = setTimeout(() => setFlashError(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashError]);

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

    // Hitung statistik progress
    const totalChapters = chapters.length;
    const gradedCount = chapters.filter(c => c.status === 'graded').length;
    const activeCount = chapters.filter(c => ['unlocked', 'submitted'].includes(c.status)).length;
    const lockedCount = chapters.filter(c => c.status === 'locked').length;

    return (
        <AppLayout>
            <Head title="Daftar Bab & Materi" />

            <div className="space-y-6">
                {/* Flash Error */}
                {flashError && (
                    <div className="flex items-start gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm font-medium shadow-sm animate-pulse-once">
                        <svg className="w-5 h-5 mt-0.5 shrink-0 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>{flashError}</span>
                        <button onClick={() => setFlashError(null)} className="ml-auto text-rose-400 hover:text-rose-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Header & Stats */}
                <div className="bg-gradient-to-r from-brand-navy to-brand-teal text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-blue-950/20">
                    <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-300">Kurikulum DPIB</span>
                                <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight">Daftar Bab & Materi</h1>
                                <p className="text-blue-100/80 text-sm mt-1.5">
                                    Selesaikan setiap bab secara berurutan untuk membuka materi berikutnya.
                                </p>
                            </div>
                            {/* Progress mini stats */}
                            <div className="flex gap-3 flex-wrap">
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-center min-w-[72px] border border-white/10">
                                    <p className="text-2xl font-bold text-white">{gradedCount}</p>
                                    <p className="text-[10px] font-semibold text-blue-200 uppercase tracking-wide mt-0.5">Selesai</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-center min-w-[72px] border border-white/10">
                                    <p className="text-2xl font-bold text-white">{activeCount}</p>
                                    <p className="text-[10px] font-semibold text-blue-200 uppercase tracking-wide mt-0.5">Aktif</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-center min-w-[72px] border border-white/10">
                                    <p className="text-2xl font-bold text-white">{lockedCount}</p>
                                    <p className="text-[10px] font-semibold text-blue-200 uppercase tracking-wide mt-0.5">Terkunci</p>
                                </div>
                            </div>
                        </div>

                        {/* Progress bar overall */}
                        {totalChapters > 0 && (
                            <div className="mt-5">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs text-blue-200 font-medium">Progres Keseluruhan</span>
                                    <span className="text-xs font-bold text-white">{gradedCount}/{totalChapters} Bab</span>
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

                {/* Chapter Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {chapters.map((chapter, index) => {
                        const config = STATUS_CONFIG[chapter.status] || STATUS_CONFIG.locked;
                        const isAccessible = chapter.status !== 'locked';
                        const prevBab = index > 0 ? chapters[index - 1] : null;
                        const prevBabNumber = prevBab ? prevBab.order_number : '';
                        const prevBabTitle = prevBab ? prevBab.title : '';

                        return (
                            <div
                                key={chapter.id}
                                className={`group relative rounded-2xl border p-5 hover:scale-[1.02] hover:shadow-md transition-all duration-300 ease-in-out ${config.cardClasses} ${
                                    isAccessible ? 'hover:-translate-y-0.5' : 'cursor-not-allowed'
                                }`}
                            >
                                {chapter.status === 'locked' && (
                                    <>
                                        <button 
                                            className="info-tooltip-btn absolute top-3 right-3 w-5 h-5 rounded-full bg-brand-locked/20 text-brand-locked flex items-center justify-center hover:bg-brand-locked/30 transition-colors"
                                            onClick={(e) => { e.stopPropagation(); setActiveTooltip(activeTooltip === chapter.id ? null : chapter.id) }}
                                        >
                                            <Info size={12} />
                                        </button>
                                        <div className={`info-tooltip-box absolute top-8 right-0 z-50 w-64 p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-xs text-gray-700 font-normal ${
                                            activeTooltip === chapter.id
                                                ? 'opacity-100 translate-y-0 transition-all duration-300 ease-out transform'
                                                : 'opacity-0 -translate-y-2 pointer-events-none transition-all duration-300 ease-in transform'
                                        }`}>
                                            <p>Untuk membuka bab ini, selesaikan dan dapatkan nilai kelulusan (≥KKM) pada <strong>Bab {prevBabNumber}: {prevBabTitle}</strong> terlebih dahulu.</p>
                                        </div>
                                    </>
                                )}

                                <div className="flex items-start gap-4">
                                    {/* Nomor bab */}
                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 shadow-sm ${config.numberClasses}`}>
                                        {chapter.order_number}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className={`font-bold text-sm leading-snug ${chapter.status === 'locked' ? 'text-slate-400' : 'text-slate-800'}`}>
                                                {chapter.title}
                                            </h3>
                                            {/* Status badge */}
                                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold border px-2 py-0.5 rounded-full shrink-0 ${config.badgeClasses}`}>
                                                {config.icon}
                                                {config.label}
                                            </span>
                                        </div>

                                        {chapter.description && (
                                            <p className={`text-xs mt-1.5 leading-relaxed line-clamp-2 ${chapter.status === 'locked' ? 'text-slate-400' : 'text-slate-500'}`}>
                                                {chapter.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Action area */}
                                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                                    {/* Tombol aksi atau info terkunci */}
                                    {isAccessible ? (
                                        <Link
                                            href={`/siswa/chapters/${chapter.id}`}
                                            className={`inline-flex items-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold transition-all duration-200 ${
                                                chapter.status === 'graded'
                                                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                                    : chapter.status === 'submitted'
                                                    ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-200'
                                                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200'
                                            }`}
                                        >
                                            {chapter.status === 'graded' ? (
                                                <>
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                    Review Materi
                                                </>
                                            ) : chapter.status === 'submitted' ? (
                                                <>
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    Lihat Status
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Mulai Belajar
                                                </>
                                            )}
                                        </Link>
                                    ) : (
                                        /* Tombol disabled */
                                        <div className="group/btn relative">
                                            <button
                                                disabled
                                                aria-disabled="true"
                                                className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-slate-100 text-slate-400 cursor-not-allowed"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                                </svg>
                                                Terkunci
                                            </button>
                                        </div>
                                    )}

                                    {/* Connector line jika bukan bab terakhir */}
                                    {chapter.status === 'graded' && (
                                        <span className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                            </svg>
                                            Tuntas
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {chapters.length === 0 && (
                    <div className="text-center py-16 text-slate-400">
                        <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <p className="font-semibold text-sm">Belum ada bab yang tersedia</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
