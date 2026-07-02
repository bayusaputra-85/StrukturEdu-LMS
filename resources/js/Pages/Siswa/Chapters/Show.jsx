import React, { useEffect, useState } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import SubmissionHistory from '../../../Components/SubmissionHistory';

/**
 * Render materi berdasarkan tipe: text, pdf, video_url, file
 */
function MaterialItem({ material, index }) {
    const [isExpanded, setIsExpanded] = useState(true);

    const typeConfig = {
        text: {
            label: 'Teks',
            icon: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M4 6h16M4 10h16M4 14h10M4 18h10" />
                </svg>
            ),
            badgeClasses: 'bg-blue-100 text-blue-700 border-blue-200',
        },
        pdf: {
            label: 'PDF',
            icon: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            ),
            badgeClasses: 'bg-rose-100 text-rose-700 border-rose-200',
        },
        video_url: {
            label: 'Video',
            icon: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            badgeClasses: 'bg-purple-100 text-purple-700 border-purple-200',
        },
        file: {
            label: 'File Teknik',
            icon: (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
            ),
            badgeClasses: 'bg-amber-100 text-amber-700 border-amber-200',
        },
    };

    const config = typeConfig[material.type] || typeConfig.text;

    /**
     * Ekstrak YouTube video ID dari berbagai format URL
     */
    const extractYouTubeId = (url) => {
        if (!url) {
            return null;
        }
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
        ];
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) {
                return match[1];
            }
        }

        return null;
    };

    const renderContent = () => {
        switch (material.type) {
            case 'text':
                return (
                    <div
                        className="prose prose-sm prose-slate max-w-none mt-4 text-slate-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: material.content || '<p class="text-slate-400 italic">Konten belum tersedia.</p>' }}
                    />
                );

            case 'video_url': {
                const videoId = extractYouTubeId(material.external_url);
                return videoId ? (
                    <div className="mt-4 aspect-video rounded-xl overflow-hidden bg-slate-900 shadow-lg">
                        <iframe
                            src={`https://www.youtube.com/embed/${videoId}`}
                            title={material.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        />
                    </div>
                ) : (
                    <a
                        href={material.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Buka Video
                    </a>
                );
            }

            case 'pdf':
                return (
                    <div className="mt-4 space-y-3">
                        {/* Embed PDF */}
                        {material.file_path && (
                            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
                                <iframe
                                    src={`/storage/${material.file_path}`}
                                    title={material.title}
                                    className="w-full"
                                    style={{ height: '500px' }}
                                />
                            </div>
                        )}
                        <a
                            href={material.file_path ? `/storage/${material.file_path}` : '#'}
                            download
                            className="inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Unduh PDF
                        </a>
                    </div>
                );

            case 'file':
                return (
                    <div className="mt-4">
                        <a
                            href={material.file_path ? `/storage/${material.file_path}` : '#'}
                            download
                            className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition-colors shadow-md shadow-amber-200"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Unduh File Teknik
                        </a>
                        {material.file_path && (
                            <p className="text-xs text-slate-400 mt-2 font-medium">
                                File: {material.file_path.split('/').pop()}
                            </p>
                        )}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {/* Header materi */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
                        {index + 1}
                    </span>
                    <div>
                        <h4 className="font-bold text-slate-800 text-sm leading-snug">{material.title}</h4>
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold border px-2 py-0.5 rounded-full ${config.badgeClasses}`}>
                        {config.icon}
                        {config.label}
                    </span>
                    <svg
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </button>

            {/* Konten materi */}
            {isExpanded && (
                <div className="px-5 pb-5">
                    {renderContent()}
                </div>
            )}
        </div>
    );
}

const STATUS_INFO = {
    locked: { label: 'Terkunci', classes: 'bg-slate-100 text-slate-500 border-slate-200' },
    unlocked: { label: 'Sedang Dipelajari', classes: 'bg-blue-100 text-blue-700 border-blue-200' },
    submitted: { label: 'Menunggu Penilaian', classes: 'bg-amber-100 text-amber-700 border-amber-200' },
    graded: { label: 'Selesai & Dinilai', classes: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
};

export default function ChapterShow() {
    const { chapter, progress, latestSubmission, submissionHistory, flash } = usePage().props;
    const [flashError, setFlashError] = useState(flash?.error || null);
    const [flashSuccess, setFlashSuccess] = useState(flash?.success || null);

    const { data, setData, post, processing, errors, progress: uploadProgress, reset } = useForm({
        file: null,
    });

    useEffect(() => {
        setFlashError(flash?.error || null);
        setFlashSuccess(flash?.success || null);
    }, [flash]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.file) return;

        post(route('siswa.submissions.store', chapter.assignment.id), {
            forceFormData: true,
            onSuccess: () => {
                reset();
            },
        });
    };

    const statusInfo = STATUS_INFO[progress?.status] || STATUS_INFO.locked;

    return (
        <AppLayout>
            <Head title={`Bab ${chapter.order_number}: ${chapter.title}`} />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Flash Error */}
                {flashError && (
                    <div className="flex items-start gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm font-medium shadow-sm">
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

                {/* Flash Success */}
                {flashSuccess && (
                    <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium shadow-sm">
                        <svg className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{flashSuccess}</span>
                        <button onClick={() => setFlashSuccess(null)} className="ml-auto text-emerald-400 hover:text-emerald-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Chapter Header */}
                <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-blue-950/30">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-xs text-blue-300 mb-4">
                            <Link href="/siswa/chapters" className="hover:text-white transition-colors">
                                Daftar Bab
                            </Link>
                            <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                            <span className="text-white/70">Bab {chapter.order_number}</span>
                        </div>

                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
                                    Bab {chapter.order_number}
                                </span>
                                <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight leading-tight">
                                    {chapter.title}
                                </h1>
                                {chapter.description && (
                                    <p className="text-blue-100/75 text-sm mt-2 leading-relaxed">
                                        {chapter.description}
                                    </p>
                                )}
                            </div>
                            {/* Status badge */}
                            <span className={`shrink-0 text-[10px] font-bold border px-2.5 py-1 rounded-full ${statusInfo.classes}`}>
                                {statusInfo.label}
                            </span>
                        </div>

                        {/* Jumlah materi */}
                        <div className="mt-4 flex items-center gap-2 text-xs text-blue-200">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                            </svg>
                            {chapter.materials.length} materi pembelajaran
                            {chapter.assignment && (
                                <>
                                    <span className="text-blue-400">·</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    1 tugas besar
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Daftar Materi */}
                {chapter.materials.length > 0 ? (
                    <div className="space-y-3">
                        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-1">
                            Materi Pembelajaran
                        </h2>
                        {chapter.materials.map((material, index) => (
                            <MaterialItem key={material.id} material={material} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-slate-400">
                        <svg className="w-10 h-10 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-sm font-semibold">Materi belum tersedia</p>
                        <p className="text-xs mt-1">Guru belum menambahkan materi untuk bab ini.</p>
                    </div>
                )}

                {/* Tugas Besar */}
                {chapter.assignment && (
                    <div className="space-y-3">
                        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-1">
                            Tugas Besar
                        </h2>

                        <div className={`bg-white rounded-2xl border p-6 shadow-sm ${
                            progress?.status === 'graded'
                                ? 'border-emerald-200 bg-emerald-50/20'
                                : progress?.status === 'submitted'
                                ? 'border-amber-200 bg-amber-50/20'
                                : 'border-blue-200 bg-blue-50/10'
                        }`}>
                            {/* Judul & info tugas */}
                            <div className="flex items-start gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                    progress?.status === 'graded'
                                        ? 'bg-emerald-100'
                                        : progress?.status === 'submitted'
                                        ? 'bg-amber-100'
                                        : 'bg-blue-100'
                                }`}>
                                    <svg className={`w-5 h-5 ${
                                        progress?.status === 'graded'
                                            ? 'text-emerald-600'
                                            : progress?.status === 'submitted'
                                            ? 'text-amber-600'
                                            : 'text-blue-600'
                                    }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-slate-800">{chapter.assignment.title}</h3>
                                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{chapter.assignment.description}</p>
                                </div>
                            </div>

                            {/* Info deadline & ekstensi */}
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {chapter.assignment.deadline && (
                                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Deadline</p>
                                        <p className="text-sm font-semibold text-slate-700 mt-0.5">
                                            {new Date(chapter.assignment.deadline).toLocaleDateString('id-ID', {
                                                day: 'numeric', month: 'long', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                )}
                                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ekstensi Diterima</p>
                                    <p className="text-sm font-semibold text-slate-700 mt-0.5 font-mono">
                                        {chapter.assignment.allowed_extensions}
                                    </p>
                                </div>
                                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Maks. Ukuran</p>
                                    <p className="text-sm font-semibold text-slate-700 mt-0.5">
                                        {Math.round((chapter.assignment.max_file_size || 51200) / 1024)} MB
                                    </p>
                                </div>
                            </div>

                            {/* Info submission sebelumnya */}
                            {latestSubmission && (
                                <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                        Pengiriman Terakhir (Percobaan ke-{latestSubmission.attempt_number})
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                        </svg>
                                        <span className="text-sm text-slate-700 font-medium truncate">
                                            {latestSubmission.original_filename}
                                        </span>
                                    </div>
                                    {latestSubmission.score !== null && latestSubmission.score !== undefined && (
                                        <div className="mt-2 flex items-center gap-2">
                                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                                latestSubmission.score >= 70
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-rose-100 text-rose-700'
                                            }`}>
                                                Nilai: {latestSubmission.score}/100
                                            </span>
                                            {latestSubmission.score >= 70 ? (
                                                <span className="text-xs text-emerald-600 font-semibold">✓ Di atas KKM</span>
                                            ) : (
                                                <span className="text-xs text-rose-600 font-semibold">Di bawah KKM (70)</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Tombol upload / status graded */}
                            <div className="mt-5 pt-4 border-t border-slate-100">
                                {progress?.status === 'graded' && latestSubmission?.score >= 70 ? (
                                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-bold">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"
                                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Tugas sudah dinilai dan tuntas. Upload tidak tersedia.
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                                Kirim Berkas Tugas (Maksimal Percobaan Bebas)
                                            </label>
                                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl hover:border-blue-400 hover:bg-blue-50/10 transition-colors">
                                                <div className="space-y-1 text-center">
                                                    <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    <div className="flex text-sm text-slate-600 justify-center">
                                                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-semibold text-blue-600 hover:text-blue-500 focus-within:outline-none">
                                                            <span>Pilih berkas</span>
                                                            <input
                                                                id="file-upload"
                                                                name="file-upload"
                                                                type="file"
                                                                className="sr-only"
                                                                accept={chapter.assignment.allowed_extensions ? chapter.assignment.allowed_extensions.split(',').map(ext => `.${ext.trim()}`).join(',') : '*'}
                                                                onChange={e => setData('file', e.target.files[0])}
                                                            />
                                                        </label>
                                                        <p className="pl-1">atau drag and drop</p>
                                                    </div>
                                                    <p className="text-xs text-slate-500">
                                                        {data.file ? `Terpilih: ${data.file.name} (${Math.round(data.file.size / 1024)} KB)` : `${chapter.assignment.allowed_extensions.toUpperCase()} hingga ${Math.round((chapter.assignment.max_file_size || 51200) / 1024)}MB`}
                                                    </p>
                                                </div>
                                            </div>
                                            {errors.file && (
                                                <p className="text-xs text-rose-600 font-semibold mt-2">{errors.file}</p>
                                            )}
                                        </div>

                                        {uploadProgress && (
                                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                                <div className="bg-blue-600 h-full rounded-full transition-all duration-300" style={{ width: `${uploadProgress.percentage}%` }} />
                                            </div>
                                        )}

                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                disabled={processing || !data.file}
                                                className="inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-200"
                                            >
                                                {processing ? 'Mengirim...' : 'Kumpulkan Tugas'}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Riwayat Pengumpulan */}
                        <SubmissionHistory history={submissionHistory} />
                    </div>
                )}

                {/* Back button */}
                <div className="flex justify-start pb-4">
                    <Link
                        href="/siswa/chapters"
                        className="inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Kembali ke Daftar Bab
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
