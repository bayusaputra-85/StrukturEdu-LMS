import React, { useEffect, useState } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

function DeleteModal({ chapter, onConfirm, onCancel }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onCancel} />
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-100 animate-in zoom-in-95">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">Hapus Bab</h3>
                        <p className="text-xs text-slate-500">Tindakan ini tidak dapat dibatalkan</p>
                    </div>
                </div>
                <p className="text-sm text-slate-600 mb-5">
                    Anda yakin ingin menghapus bab <strong className="text-slate-800">"{chapter.title}"</strong>?
                    Semua materi di dalamnya akan ikut terhapus.
                </p>
                <div className="flex gap-2">
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors"
                    >
                        Ya, Hapus
                    </button>
                    <button
                        onClick={onCancel}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                    >
                        Batal
                    </button>
                </div>
            </div>
        </div>
    );
}

const STATUS_BADGE = {
    published: 'bg-brand-sage/10 text-brand-sage border-brand-sage/20',
    draft: 'bg-amber-100 text-amber-700 border-amber-200',
};

export default function GuruChaptersIndex() {
    const { chapters, flash } = usePage().props;
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [flashMsg, setFlashMsg] = useState({ success: flash?.success, error: flash?.error });

    useEffect(() => {
        if (flashMsg.success || flashMsg.error) {
            const timer = setTimeout(() => setFlashMsg({}), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMsg]);

    const handleDelete = () => {
        if (!deleteTarget) {
            return;
        }
        router.delete(route('guru.chapters.destroy', deleteTarget.id), {
            onSuccess: () => setDeleteTarget(null),
        });
    };

    return (
        <AppLayout>
            <Head title="Kelola Bab & Materi" />

            <div className="space-y-6">
                {/* Flash messages */}
                {flashMsg.success && (
                    <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium">
                        <svg className="w-5 h-5 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {flashMsg.success}
                        <button onClick={() => setFlashMsg({})} className="ml-auto text-emerald-400 hover:text-emerald-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}
                {flashMsg.error && (
                    <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm font-medium">
                        <svg className="w-5 h-5 shrink-0 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {flashMsg.error}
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
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal">Manajemen Kurikulum</span>
                            <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight">Bab & Materi</h1>
                            <p className="text-slate-200 text-sm mt-1">{chapters.length} bab tersedia dalam kurikulum DPIB</p>
                        </div>
                        <Link
                            href={route('guru.chapters.create')}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal/80 text-white font-bold text-sm transition-all shadow-lg shadow-brand-teal/20 shrink-0"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Tambah Bab Baru
                        </Link>
                    </div>
                </div>

                {/* Tabel chapter */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    {chapters.length === 0 ? (
                        <div className="text-center py-16 text-slate-400">
                            <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            <p className="font-semibold text-sm">Belum ada bab</p>
                            <p className="text-xs mt-1">Klik "Tambah Bab Baru" untuk memulai</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-12">No.</th>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Judul Bab</th>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-24">Status</th>
                                        <th className="text-center px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-24">Materi</th>
                                        <th className="text-center px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-28">Tugas Masuk</th>
                                        <th className="text-right px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-36">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {chapters.map((chapter) => (
                                        <tr
                                            key={chapter.id}
                                            className="hover:bg-slate-50/50 transition-colors"
                                        >
                                            <td className="px-5 py-4">
                                                <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                                                    {chapter.order_number}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-slate-800">{chapter.title}</p>
                                                {chapter.description && (
                                                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{chapter.description}</p>
                                                )}
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={`inline-block text-[10px] font-bold border px-2 py-0.5 rounded-full capitalize ${STATUS_BADGE[chapter.status] || STATUS_BADGE.draft}`}>
                                                    {chapter.status === 'published' ? 'Published' : 'Draft'}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-center">
                                                <span className="text-sm font-bold text-slate-700">{chapter.materials_count}</span>
                                                <span className="text-xs text-slate-400 block">materi</span>
                                            </td>
                                            <td className="px-5 py-4 text-center">
                                                {chapter.pending_submissions > 0 ? (
                                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-full">
                                                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                                                        {chapter.pending_submissions} pending
                                                    </span>
                                                ) : (
                                                    <span className="text-xs text-slate-400">—</span>
                                                )}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={route('guru.chapters.edit', chapter.id)}
                                                        className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition-colors border border-blue-100"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => setDeleteTarget(chapter)}
                                                        className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors border border-rose-100"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Modal */}
            {deleteTarget && (
                <DeleteModal
                    chapter={deleteTarget}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteTarget(null)}
                />
            )}
        </AppLayout>
    );
}
