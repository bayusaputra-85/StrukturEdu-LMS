import React, { useEffect, useState } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import MaterialForm from '../../../Components/MaterialForm';

// ─────────────────────────────────────────────
// Section: Info & Form Edit Chapter
// ─────────────────────────────────────────────
function ChapterInfoSection({ chapter }) {
    const { data, setData, put, processing, errors } = useForm({
        title: chapter.title,
        order_number: chapter.order_number,
        description: chapter.description || '',
        status: chapter.status,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('guru.chapters.update', chapter.id));
    };

    const inputClass = (field) =>
        `w-full px-4 py-3 rounded-xl border text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
            errors[field]
                ? 'border-rose-300 bg-rose-50 focus:ring-rose-300 text-rose-800'
                : 'border-slate-200 bg-white focus:ring-emerald-300 focus:border-emerald-400 text-slate-800'
        }`;

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-800 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">1</span>
                Informasi Bab
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                            Nomor Urut <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={data.order_number}
                            onChange={(e) => setData('order_number', parseInt(e.target.value))}
                            className={inputClass('order_number')}
                        />
                        {errors.order_number && (
                            <p className="text-xs text-rose-600 mt-1 font-medium">{errors.order_number}</p>
                        )}
                    </div>
                    <div className="sm:col-span-3">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                            Judul Bab <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className={inputClass('title')}
                        />
                        {errors.title && (
                            <p className="text-xs text-rose-600 mt-1 font-medium">{errors.title}</p>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Deskripsi
                    </label>
                    <textarea
                        rows={3}
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        className={`${inputClass('description')} resize-y`}
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                        Status
                    </label>
                    <div className="flex gap-2">
                        {[
                            { value: 'draft', label: 'Draft', color: 'amber' },
                            { value: 'published', label: 'Published', color: 'emerald' },
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                type="button"
                                onClick={() => setData('status', opt.value)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                                    data.status === opt.value
                                        ? opt.color === 'emerald'
                                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200'
                                            : 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-200'
                                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300'
                                }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm transition-all shadow-md shadow-emerald-200"
                    >
                        {processing ? (
                            <>
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Menyimpan...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                Simpan Perubahan
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

// ─────────────────────────────────────────────
// Section: Daftar Materi + Form Tambah
// ─────────────────────────────────────────────
const TYPE_BADGE = {
    text: 'bg-blue-100 text-blue-700 border-blue-200',
    pdf: 'bg-rose-100 text-rose-700 border-rose-200',
    video_url: 'bg-purple-100 text-purple-700 border-purple-200',
    file: 'bg-amber-100 text-amber-700 border-amber-200',
};
const TYPE_LABEL = {
    text: 'Teks',
    pdf: 'PDF',
    video_url: 'Video',
    file: 'File',
};

function MaterialsSection({ chapter }) {
    const [showForm, setShowForm] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const nextOrder = (chapter.materials?.length || 0) + 1;

    const handleDeleteMaterial = (materialId) => {
        router.delete(route('guru.materials.destroy', materialId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">2</span>
                    Materi Pembelajaran
                    <span className="text-xs font-normal text-slate-400 ml-1">({chapter.materials?.length || 0} materi)</span>
                </h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                        showForm
                            ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200'
                    }`}
                >
                    {showForm ? (
                        <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Tutup Form
                        </>
                    ) : (
                        <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Tambah Materi
                        </>
                    )}
                </button>
            </div>

            {/* Form tambah materi */}
            {showForm && (
                <div className="mb-6 p-5 bg-slate-50 rounded-xl border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Form Tambah Materi Baru</h3>
                    <MaterialForm
                        chapterId={chapter.id}
                        nextOrder={nextOrder}
                        onCancel={() => setShowForm(false)}
                    />
                </div>
            )}

            {/* Daftar materi yang sudah ada */}
            {(!chapter.materials || chapter.materials.length === 0) ? (
                <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                    <svg className="w-8 h-8 mx-auto mb-2 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                            d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-sm font-semibold">Belum ada materi</p>
                    <p className="text-xs mt-0.5">Klik "Tambah Materi" untuk memulai</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {chapter.materials.map((material) => (
                        <div
                            key={material.id}
                            className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 transition-colors group"
                        >
                            <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0 shadow-sm">
                                {material.order_number}
                            </span>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-slate-800 truncate">{material.title}</p>
                                {material.external_url && (
                                    <p className="text-xs text-slate-400 truncate mt-0.5">{material.external_url}</p>
                                )}
                                {material.file_path && (
                                    <p className="text-xs text-slate-400 truncate mt-0.5">{material.file_path.split('/').pop()}</p>
                                )}
                            </div>
                            <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full shrink-0 ${TYPE_BADGE[material.type]}`}>
                                {TYPE_LABEL[material.type]}
                            </span>
                            <button
                                onClick={() => setDeleteId(material.id)}
                                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50 transition-all shrink-0"
                                title="Hapus materi"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Delete Material Confirm */}
            {deleteId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
                    <div className="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border border-slate-100">
                        <h3 className="font-bold text-slate-800 mb-2">Hapus Materi?</h3>
                        <p className="text-sm text-slate-500 mb-5">File yang terkait juga akan dihapus dari server.</p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleDeleteMaterial(deleteId)}
                                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors"
                            >
                                Hapus
                            </button>
                            <button
                                onClick={() => setDeleteId(null)}
                                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                            >
                                Batal
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─────────────────────────────────────────────
// Section: Konfigurasi Tugas Besar (Assignment)
// ─────────────────────────────────────────────
function AssignmentSection({ chapter }) {
    const existing = chapter.assignment;
    const isNew = !existing;

    const { data, setData, post, put, processing, errors } = useForm({
        title: existing?.title || '',
        description: existing?.description || '',
        deadline: existing?.deadline || '',
        max_file_size: existing?.max_file_size || 51200,
        allowed_extensions: existing?.allowed_extensions || 'pdf,dwg,skp,zip,rar',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isNew) {
            post(route('guru.assignments.store', chapter.id));
        } else {
            put(route('guru.assignments.update', existing.id));
        }
    };

    const inputClass = (field) =>
        `w-full px-4 py-3 rounded-xl border text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
            errors[field]
                ? 'border-rose-300 bg-rose-50 focus:ring-rose-300 text-rose-800'
                : 'border-slate-200 bg-white focus:ring-purple-300 focus:border-purple-400 text-slate-800'
        }`;

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-bold text-slate-800 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-700">3</span>
                Tugas Besar
                {existing ? (
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full ml-1">
                        Sudah Dikonfigurasi
                    </span>
                ) : (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full ml-1">
                        Belum Ada Tugas
                    </span>
                )}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Judul tugas */}
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Judul Tugas <span className="text-rose-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="Contoh: Menggambar Denah Lantai Dasar"
                        className={inputClass('title')}
                    />
                    {errors.title && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.title}</p>}
                </div>

                {/* Instruksi / deskripsi */}
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Instruksi Tugas <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                        rows={5}
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        placeholder="Jelaskan apa yang harus dikerjakan siswa, kriteria penilaian, dan format file yang diterima..."
                        className={`${inputClass('description')} resize-y`}
                    />
                    {errors.description && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.description}</p>}
                </div>

                {/* Deadline */}
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Deadline <span className="text-slate-400 font-normal normal-case">(opsional)</span>
                    </label>
                    <input
                        type="datetime-local"
                        value={data.deadline}
                        onChange={(e) => setData('deadline', e.target.value)}
                        className={`${inputClass('deadline')} w-full sm:w-72`}
                    />
                    {errors.deadline && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.deadline}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Ukuran file maks */}
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                            Ukuran Maks. File (KB) <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={data.max_file_size}
                            onChange={(e) => setData('max_file_size', parseInt(e.target.value))}
                            className={inputClass('max_file_size')}
                        />
                        <p className="text-xs text-slate-400 mt-1">Default 51200 KB = 50 MB</p>
                        {errors.max_file_size && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.max_file_size}</p>}
                    </div>

                    {/* Ekstensi yang diterima */}
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                            Ekstensi Diterima <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.allowed_extensions}
                            onChange={(e) => setData('allowed_extensions', e.target.value)}
                            placeholder="pdf,dwg,skp,zip,rar"
                            className={inputClass('allowed_extensions')}
                        />
                        <p className="text-xs text-slate-400 mt-1">Pisahkan dengan koma tanpa spasi</p>
                        {errors.allowed_extensions && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.allowed_extensions}</p>}
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-sm transition-all shadow-md shadow-purple-200"
                    >
                        {processing ? (
                            <>
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Menyimpan...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                {isNew ? 'Buat Tugas Besar' : 'Perbarui Konfigurasi'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

// ─────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────
export default function GuruChaptersEdit() {
    const { chapter, flash } = usePage().props;
    const [flashMsg, setFlashMsg] = useState({ success: flash?.success, error: flash?.error });

    useEffect(() => {
        if (flashMsg.success || flashMsg.error) {
            const timer = setTimeout(() => setFlashMsg({}), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMsg]);

    return (
        <AppLayout>
            <Head title={`Edit: ${chapter.title}`} />

            <div className="max-w-3xl mx-auto space-y-6">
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

                {/* Page header */}
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                        <Link href={route('guru.chapters.index')} className="hover:text-slate-800 transition-colors">
                            Bab & Materi
                        </Link>
                        <svg className="w-3.5 h-3.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-700 font-semibold truncate">Bab {chapter.order_number}: {chapter.title}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
                            Edit Bab {chapter.order_number}
                        </h1>
                        <span className={`text-[10px] font-bold border px-2.5 py-1 rounded-full ${
                            chapter.status === 'published'
                                ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                                : 'bg-amber-100 text-amber-700 border-amber-200'
                        }`}>
                            {chapter.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                    </div>
                </div>

                {/* Section 1: Info Chapter */}
                <ChapterInfoSection chapter={chapter} />

                {/* Section 2: Materi */}
                <MaterialsSection chapter={chapter} />

                {/* Section 3: Assignment */}
                <AssignmentSection chapter={chapter} />

                {/* Back button */}
                <div className="pb-4">
                    <Link
                        href={route('guru.chapters.index')}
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
