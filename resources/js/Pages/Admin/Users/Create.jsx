import React from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function AdminUsersCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'siswa',
        nis_nip: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.users.store'));
    };

    const inputClass = (field) =>
        `w-full px-4 py-3 rounded-xl border text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
            errors[field]
                ? 'border-rose-300 bg-rose-50 focus:ring-rose-300 text-rose-800'
                : 'border-slate-200 bg-white focus:ring-violet-300 focus:border-violet-400 text-slate-800'
        }`;

    return (
        <AppLayout>
            <Head title="Tambah Pengguna Baru" />

            <div className="max-w-xl mx-auto space-y-6">
                {/* Breadcrumb */}
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <Link href={route('admin.users.index')} className="hover:text-slate-800 transition-colors">
                            Manajemen Pengguna
                        </Link>
                        <svg className="w-3.5 h-3.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-700 font-semibold">Tambah Pengguna</span>
                    </div>
                    <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Tambah Pengguna Baru</h1>
                    <p className="text-sm text-slate-500 mt-1">Buat akun guru atau siswa. Password dapat diganti oleh pengguna setelah login.</p>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Nama */}
                        <div>
                            <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Nama Lengkap <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: Ahmad Budi Santoso"
                                className={inputClass('name')}
                            />
                            {errors.name && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Email <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="pengguna@smkn4.sch.id"
                                className={inputClass('email')}
                            />
                            {errors.email && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.email}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Password <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="Minimal 8 karakter"
                                className={inputClass('password')}
                            />
                            {errors.password && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.password}</p>}
                        </div>

                        {/* Role */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                Role <span className="text-rose-500">*</span>
                            </label>
                            <div className="flex gap-3">
                                {[
                                    { value: 'siswa', label: 'Siswa', desc: 'Mengakses materi belajar', color: 'emerald' },
                                    { value: 'guru', label: 'Guru', desc: 'Mengelola bab & materi', color: 'blue' },
                                ].map((opt) => (
                                    <label
                                        key={opt.value}
                                        className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                            data.role === opt.value
                                                ? opt.color === 'blue'
                                                    ? 'border-blue-400 bg-blue-50'
                                                    : 'border-emerald-400 bg-emerald-50'
                                                : 'border-slate-200 hover:border-slate-300 bg-white'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="role"
                                            value={opt.value}
                                            checked={data.role === opt.value}
                                            onChange={() => setData('role', opt.value)}
                                            className="hidden"
                                        />
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                            data.role === opt.value
                                                ? opt.color === 'blue' ? 'border-blue-500' : 'border-emerald-500'
                                                : 'border-slate-300'
                                        }`}>
                                            {data.role === opt.value && (
                                                <div className={`w-2 h-2 rounded-full ${opt.color === 'blue' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{opt.label}</p>
                                            <p className="text-xs text-slate-500">{opt.desc}</p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                            {errors.role && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.role}</p>}
                        </div>

                        {/* NIS/NIP */}
                        <div>
                            <label htmlFor="nis_nip" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                {data.role === 'guru' ? 'NIP' : 'NIS'} <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="nis_nip"
                                type="text"
                                value={data.nis_nip}
                                onChange={(e) => setData('nis_nip', e.target.value)}
                                placeholder={data.role === 'guru' ? 'Nomor Induk Pegawai' : 'Nomor Induk Siswa'}
                                className={inputClass('nis_nip')}
                            />
                            {errors.nis_nip && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.nis_nip}</p>}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white font-bold text-sm transition-all shadow-md shadow-violet-200"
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
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                        </svg>
                                        Buat Akun
                                    </>
                                )}
                            </button>
                            <Link
                                href={route('admin.users.index')}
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
