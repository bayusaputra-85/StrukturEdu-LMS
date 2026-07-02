import React, { useState, useEffect } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import InlineGradingPanel from '../../../Components/InlineGradingPanel';
import BulkActionOverlay from '../../../Components/BulkActionOverlay';
import { ClipboardX } from 'lucide-react';

export default function GradingIndex() {
    const { submissions, filters, flash } = usePage().props;
    const [flashMsg, setFlashMsg] = useState({ success: flash?.success, error: flash?.error });
    const [selectedIds, setSelectedIds] = useState([]);
    const [activeSubmission, setActiveSubmission] = useState(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    useEffect(() => {
        setFlashMsg({ success: flash?.success, error: flash?.error });
    }, [flash]);

    useEffect(() => {
        if (flashMsg.success || flashMsg.error) {
            const timer = setTimeout(() => setFlashMsg({}), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMsg]);

    const handleFilterChange = (status) => {
        setSelectedIds([]);
        router.get(route('guru.grading.index'), { status }, { preserveState: true });
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            // Hanya select submission yang belum dinilai (atau semua, tapi biasanya bulk grading berguna untuk yang belum dinilai)
            // Namun untuk fleksibilitas, select semua ID di halaman ini
            setSelectedIds(submissions.data.map(sub => sub.id));
        } else {
            setSelectedIds([]);
        }
    };

    const handleSelectItem = (id, checked) => {
        if (checked) {
            setSelectedIds([...selectedIds, id]);
        } else {
            setSelectedIds(selectedIds.filter(item => item !== id));
        }
    };

    const handleOpenPanel = (submission) => {
        setActiveSubmission(submission);
        setIsPanelOpen(true);
    };

    const handleBulkSubmit = (score, feedback) => {
        router.post(route('guru.grading.bulk-grade'), {
            submission_ids: selectedIds,
            score,
            feedback,
        }, {
            onSuccess: () => {
                setSelectedIds([]);
            },
        });
    };

    const activeTab = filters?.status || 'all';

    return (
        <AppLayout>
            <Head title="Penilaian Tugas Siswa" />

            <div className="space-y-6">
                {/* Flash Messages */}
                {flashMsg.success && (
                    <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium shadow-sm">
                        <svg className="w-5 h-5 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{flashMsg.success}</span>
                        <button onClick={() => setFlashMsg({})} className="ml-auto text-emerald-400 hover:text-emerald-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}
                {flashMsg.error && (
                    <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm font-medium shadow-sm">
                        <svg className="w-5 h-5 shrink-0 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>{flashMsg.error}</span>
                        <button onClick={() => setFlashMsg({})} className="ml-auto text-rose-400 hover:text-rose-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Header */}
                <div className="bg-brand-navy-medium text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-blue-950/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10">
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">Pengajar DPIB</span>
                        <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight">Penilaian Tugas Siswa</h1>
                        <p className="text-slate-200 text-sm mt-1">
                            {submissions.total} tugas terkumpul dari seluruh bab
                        </p>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex border-b border-slate-200 gap-1 bg-slate-100/50 p-1 rounded-xl w-fit">
                    <button
                        onClick={() => handleFilterChange('all')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                            activeTab === 'all'
                                ? 'bg-white text-slate-800 shadow-sm border border-slate-200/40'
                                : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        Semua Tugas ({activeTab === 'all' ? submissions.total : 'All'})
                    </button>
                    <button
                        onClick={() => handleFilterChange('pending')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                            activeTab === 'pending'
                                ? 'bg-white text-slate-800 shadow-sm border border-slate-200/40'
                                : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        Belum Dinilai
                    </button>
                    <button
                        onClick={() => handleFilterChange('graded')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                            activeTab === 'graded'
                                ? 'bg-white text-slate-800 shadow-sm border border-slate-200/40'
                                : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        Sudah Dinilai
                    </button>
                </div>

                {/* Table container */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    {submissions.data.length === 0 ? (
                        <div className="text-center py-16 px-4 flex flex-col items-center justify-center text-slate-400">
                            <ClipboardX size={64} className="text-slate-300 mb-4 stroke-[1.5]" />
                            <p className="font-bold text-slate-700 text-sm">Semua tugas beres!</p>
                            <p className="text-xs text-slate-500 mt-1 max-w-sm">Belum ada tugas baru yang perlu dinilai.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-slate-100 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    <tr>
                                        <th className="px-5 py-4 w-12 text-center">
                                            <input
                                                type="checkbox"
                                                onChange={handleSelectAll}
                                                checked={selectedIds.length === submissions.data.length && submissions.data.length > 0}
                                                className="rounded border-slate-300 text-brand-teal focus:ring-brand-teal cursor-pointer"
                                            />
                                        </th>
                                        <th className="px-5 py-4">Siswa</th>
                                        <th className="px-5 py-4">Bab & Tugas</th>
                                        <th className="px-5 py-4 w-44">Waktu Kirim</th>
                                        <th className="px-5 py-4 w-36">Nilai / Status</th>
                                        <th className="px-5 py-4 w-32 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {submissions.data.map((submission) => {
                                        const isSelected = selectedIds.includes(submission.id);
                                        const isGraded = submission.score !== null;

                                        return (
                                            <tr key={submission.id} className={`hover:bg-slate-50/40 transition-colors ${isSelected ? 'bg-blue-50/10' : ''}`}>
                                                <td className="px-5 py-4 text-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={isSelected}
                                                        onChange={(e) => handleSelectItem(submission.id, e.target.checked)}
                                                        className="rounded border-slate-300 text-brand-teal focus:ring-brand-teal cursor-pointer"
                                                    />
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center font-bold text-xs shrink-0">
                                                            {submission.student?.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-slate-800 leading-none">{submission.student?.name}</p>
                                                            <span className="text-[10px] text-slate-400 font-mono mt-1 block">NIS: {submission.student?.nis_nip}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-slate-800 leading-snug">{submission.assignment?.title}</p>
                                                    <span className="inline-block text-[9px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full mt-1 border border-slate-200/40">
                                                        Bab {submission.assignment?.chapter?.order_number}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 text-slate-500 font-medium">
                                                    {new Date(submission.submitted_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric', month: 'short', year: 'numeric'
                                                    })}, {new Date(submission.submitted_at).toLocaleTimeString('id-ID', {
                                                        hour: '2-digit', minute: '2-digit'
                                                    })}
                                                </td>
                                                <td className="px-5 py-4 font-semibold">
                                                    {isGraded ? (
                                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                                            submission.score >= 70
                                                                ? 'bg-brand-sage/10 text-brand-sage border border-brand-sage/20'
                                                                : 'bg-rose-50 text-rose-700 border border-rose-200/50'
                                                        }`}>
                                                            Nilai: {submission.score}
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/50">
                                                            <span className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
                                                            Belum Dinilai
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4 text-right">
                                                    <button
                                                        onClick={() => handleOpenPanel(submission)}
                                                        className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-brand-teal hover:bg-brand-teal/90 text-white text-xs font-bold transition-colors border border-transparent"
                                                    >
                                                        Nilai Cepat
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Pagination */}
                    {submissions.last_page > 1 && (
                        <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                            <span>
                                Menampilkan {submissions.from}–{submissions.to} dari {submissions.total} tugas masuk
                            </span>
                            <div className="flex gap-1">
                                {submissions.links.map((link, i) => (
                                    <button
                                        key={i}
                                        disabled={!link.url}
                                        onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                        className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                                            link.active
                                                ? 'bg-brand-navy text-white'
                                                : link.url
                                                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                                    : 'opacity-30 cursor-not-allowed text-slate-400'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Inline Grading Slide-over Panel */}
            <InlineGradingPanel
                isOpen={isPanelOpen}
                onClose={() => setIsPanelOpen(false)}
                submission={activeSubmission}
            />

            {/* Floating Bulk Action Overlay */}
            <BulkActionOverlay
                selectedCount={selectedIds.length}
                onClear={() => setSelectedIds([])}
                onSubmit={handleBulkSubmit}
            />
        </AppLayout>
    );
}
