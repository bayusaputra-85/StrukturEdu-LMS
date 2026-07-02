import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function InlineGradingPanel({ isOpen, onClose, submission }) {
    if (!submission) return null;

    const { data, setData, patch, processing, errors, reset } = useForm({
        score: submission.score !== null ? submission.score.toString() : '',
        feedback: submission.feedback || '',
    });

    // Reset form data when submission changes
    useEffect(() => {
        setData({
            score: submission.score !== null ? submission.score.toString() : '',
            feedback: submission.feedback || '',
        });
    }, [submission]);

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route('guru.grading.grade', submission.id), {
            onSuccess: () => {
                onClose();
            },
        });
    };

    const parsedScore = parseInt(data.score, 10);
    const isKKMPassed = !isNaN(parsedScore) && parsedScore >= 70;

    return (
        <div className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
                <div className={`w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    {/* Header */}
                    <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-slate-800 text-base">Nilai Cepat Tugas</h3>
                            <p className="text-xs text-slate-400 mt-0.5 font-medium">Beri nilai & feedback langsung</p>
                        </div>
                        <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* Student Info */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                            <div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Siswa</span>
                                <h4 className="font-bold text-slate-800 text-sm mt-0.5">{submission.student?.name}</h4>
                                <span className="text-xs text-slate-500 font-medium font-mono">NIS/NIP: {submission.student?.nis_nip}</span>
                            </div>

                            <div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Bab & Tugas</span>
                                <h5 className="font-bold text-slate-800 text-xs mt-0.5">
                                    Bab {submission.assignment?.chapter?.order_number}: {submission.assignment?.title}
                                </h5>
                            </div>

                            <div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Berkas Tugas</span>
                                <div className="mt-1 flex items-center justify-between bg-white border border-slate-100 rounded-lg p-2 text-xs">
                                    <span className="truncate font-semibold text-slate-700 max-w-[200px]" title={submission.original_filename}>
                                        {submission.original_filename}
                                    </span>
                                    <a
                                        href={`/siswa/submissions/${submission.id}/download`}
                                        className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-800 shrink-0"
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        Unduh
                                    </a>
                                </div>
                                <span className="text-[10px] text-slate-400 font-semibold mt-1 block">
                                    Format: {submission.file_extension.toUpperCase()} · Percobaan ke-{submission.attempt_number}
                                </span>
                            </div>
                        </div>

                        {/* Grading Form */}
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

                            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="py-2 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors"
                                >
                                    Batal
                                </button>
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
            </div>
        </div>
    );
}
