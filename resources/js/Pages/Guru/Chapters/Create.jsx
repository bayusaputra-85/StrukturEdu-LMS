import React from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function GuruChaptersCreate({ nextOrder }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        order_number: nextOrder || 1,
        description: '',
        status: 'draft',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('guru.chapters.store'));
    };

    const inputClass = (field) =>
        `w-full px-4 py-3 rounded-xl border text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
            errors[field]
                ? 'border-rose-300 bg-rose-50 focus:ring-rose-300 text-rose-800'
                : 'border-slate-200 bg-white focus:ring-emerald-300 focus:border-emerald-400 text-slate-800'
        }`;

    return (
        <AppLayout>
            <Head title="Tambah Bab Baru" />

            <div className="max-w-2xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <Link href={route('guru.chapters.index')} className="hover:text-slate-800 transition-colors">
                            Bab & Materi
                        </Link>
                        <svg className="w-3.5 h-3.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-700 font-semibold">Tambah Bab Baru</span>
                    </div>
                    <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Tambah Bab Baru</h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Buat bab baru dalam kurikulum. Materi dan tugas dapat ditambahkan setelah bab tersimpan.
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Nomor Urut */}
                        <div>
                            <label htmlFor="order_number" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Nomor Urut Bab <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="order_number"
                                type="number"
                                min="1"
                                value={data.order_number}
                                onChange={(e) => setData('order_number', parseInt(e.target.value))}
                                className={`${inputClass('order_number')} w-32`}
                            />
                            <p className="text-xs text-slate-400 mt-1">
                                Nomor urut menentukan posisi bab dalam alur belajar sequential.
                            </p>
                            {errors.order_number && (
                                <p className="text-xs text-rose-600 mt-1 font-medium">{errors.order_number}</p>
                            )}
                        </div>

                        {/* Judul */}
                        <div>
                            <label htmlFor="title" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Judul Bab <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="title"
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Contoh: Pengenalan AutoCAD & Koordinat"
                                className={inputClass('title')}
                            />
                            {errors.title && (
                                <p className="text-xs text-rose-600 mt-1 font-medium">{errors.title}</p>
                            )}
                        </div>

                        {/* Deskripsi */}
                        <div>
                            <label htmlFor="description" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Deskripsi <span className="text-slate-400 font-normal normal-case">(opsional)</span>
                            </label>
                            <textarea
                                id="description"
                                rows={4}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Deskripsi singkat tentang topik yang dipelajari dalam bab ini..."
                                className={`${inputClass('description')} resize-y`}
                            />
                            {errors.description && (
                                <p className="text-xs text-rose-600 mt-1 font-medium">{errors.description}</p>
                            )}
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                Status Publikasi <span className="text-rose-500">*</span>
                            </label>
                            <div className="flex gap-3">
                                {[
                                    { value: 'draft', label: 'Draft', desc: 'Siswa tidak bisa melihat', color: 'amber' },
                                    { value: 'published', label: 'Published', desc: 'Siswa bisa mengakses', color: 'emerald' },
                                ].map((opt) => (
                                    <label
                                        key={opt.value}
                                        className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                            data.status === opt.value
                                                ? opt.color === 'emerald'
                                                    ? 'border-emerald-400 bg-emerald-50'
                                                    : 'border-amber-400 bg-amber-50'
                                                : 'border-slate-200 hover:border-slate-300 bg-white'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="status"
                                            value={opt.value}
                                            checked={data.status === opt.value}
                                            onChange={() => setData('status', opt.value)}
                                            className="hidden"
                                        />
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                            data.status === opt.value
                                                ? opt.color === 'emerald'
                                                    ? 'border-emerald-500'
                                                    : 'border-amber-500'
                                                : 'border-slate-300'
                                        }`}>
                                            {data.status === opt.value && (
                                                <div className={`w-2 h-2 rounded-full ${
                                                    opt.color === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'
                                                }`} />
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{opt.label}</p>
                                            <p className="text-xs text-slate-500">{opt.desc}</p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                            {errors.status && (
                                <p className="text-xs text-rose-600 mt-1 font-medium">{errors.status}</p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm transition-all shadow-md shadow-emerald-200"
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
                                        Simpan Bab
                                    </>
                                )}
                            </button>
                            <Link
                                href={route('guru.chapters.index')}
                                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
