import React from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function GradingShow() {
    const { submission, attempts = [], flash } = usePage().props;

    const { data, setData, patch, processing, errors } = useForm({
        score: submission.score !== null ? submission.score.toString() : '',
        feedback: submission.feedback || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route('guru.grading.grade', submission.id));
    };

    const parsedScore = parseInt(data.score, 10);
    const isKKMPassed = !isNaN(parsedScore) && parsedScore >= 70;

    return (
        <AppLayout>
            <Head title={`Detail Tugas: ${submission.student?.name}`} />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header / Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Link href={route('guru.grading.index')} className="hover:text-slate-800 transition-colors">
                        Penilaian Tugas
                    </Link>
                    <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-slate-800 font-semibold">Detail Tugas</span>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column: Grade Form */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Task Detail Card */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <span className="inline-block text-[9px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200/40">
                                        Bab {submission.assignment?.chapter?.order_number}
                                    </span>
                                    <h2 className="text-lg font-bold text-slate-800 mt-2">{submission.assignment?.title}</h2>
                                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{submission.assignment?.description}</p>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-xs">
                                <div className="flex justify-between">
                                    <span className="text-slate-400 font-medium">Siswa:</span>
                                    <span className="font-bold text-slate-800">{submission.student?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400 font-medium">NIS:</span>
                                    <span className="font-mono text-slate-700">{submission.student?.nis_nip}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400 font-medium">File Terkirim:</span>
                                    <a
                                        href={`/siswa/submissions/${submission.id}/download`}
                                        className="font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        {submission.original_filename}
                                    </a>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400 font-medium">Ukuran & Format:</span>
                                    <span className="font-semibold text-slate-700">
                                        {submission.file_size} KB ({submission.file_extension.toUpperCase()})
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400 font-medium">Waktu Pengumpulan:</span>
                                    <span className="font-semibold text-slate-700">
                                        {new Date(submission.submitted_at).toLocaleString('id-ID')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Grading Action Card */}
                        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
                            <h3 className="font-bold text-slate-800 text-sm">Form Penilaian</h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Masukkan Nilai (0 - 100)
                                    </label>
                                    <div className="relative rounded-xl shadow-sm">
                                        <input
                                            type="number"
                                            min="0"
                                            max="100"
                                            required
                                            value={data.score}
                                            onChange={e => setData('score', e.target.value)}
                                            className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm font-bold text-slate-800"
                                            placeholder="Contoh: 85"
                                        />
                                        {data.score !== '' && (
                                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                                {isKKMPassed ? (
                                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                                                        ✓ Lulus KKM (70)
                                                    </span>
                                                ) : (
                                                    <span className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                                                        Remedi (Di bawah 70)
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    {errors.score && (
                                        <p className="text-xs text-rose-600 font-semibold mt-1">{errors.score}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Feedback / Masukan Guru
                                    </label>
                                    <textarea
                                        rows="4"
                                        value={data.feedback}
                                        onChange={e => setData('feedback', e.target.value)}
                                        className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm text-slate-700 leading-relaxed"
                                        placeholder="Berikan masukan koreksi gambar teknik..."
                                    />
                                    {errors.feedback && (
                                        <p className="text-xs text-rose-600 font-semibold mt-1">{errors.feedback}</p>
                                    )}
                                </div>

                                <div className="flex items-center justify-end gap-3 pt-2">
                                    <Link
                                        href={route('guru.grading.index')}
                                        className="py-2 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors"
                                    >
                                        Kembali
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="py-2 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-md shadow-emerald-200"
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan Nilai'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Right Column: Attempts History */}
                    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm h-fit space-y-4">
                        <h3 className="font-bold text-slate-800 text-sm">Riwayat Percobaan</h3>
                        <div className="flow-root">
                            <ul className="-mb-8">
                                {attempts.map((attempt, attemptIdx) => {
                                    const isCurrent = attempt.id === submission.id;
                                    const isGraded = attempt.score !== null;

                                    return (
                                        <li key={attempt.id}>
                                            <div className="relative pb-8">
                                                {attemptIdx !== attempts.length - 1 ? (
                                                    <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true" />
                                                ) : null}
                                                <div className="relative flex space-x-3">
                                                    <div>
                                                        <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white text-xs font-bold ${
                                                            isCurrent
                                                                ? 'bg-blue-600 text-white'
                                                                : 'bg-slate-100 text-slate-600'
                                                        }`}>
                                                            {attempt.attempt_number}
                                                        </span>
                                                    </div>
                                                    <div className="flex-1 min-w-0 pt-1.5 flex justify-between space-x-4">
                                                        <div>
                                                            <p className="text-xs text-slate-700 font-semibold">
                                                                Percobaan {attempt.attempt_number}
                                                            </p>
                                                            <span className="text-[10px] text-slate-400 block mt-0.5">
                                                                {new Date(attempt.submitted_at).toLocaleDateString('id-ID')}
                                                            </span>
                                                        </div>
                                                        <div className="text-right text-xs whitespace-nowrap font-bold">
                                                            {isGraded ? (
                                                                <span className={attempt.score >= 70 ? 'text-emerald-600' : 'text-rose-600'}>
                                                                    Nilai: {attempt.score}
                                                                </span>
                                                            ) : (
                                                                <span className="text-amber-600">Pending</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
