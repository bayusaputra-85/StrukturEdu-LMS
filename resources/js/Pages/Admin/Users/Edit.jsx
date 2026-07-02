import React, { useEffect, useState } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function AdminUsersEdit() {
    const { user, flash } = usePage().props;
    const [flashMsg, setFlashMsg] = useState({ success: flash?.success, error: flash?.error });

    useEffect(() => {
        if (flashMsg.success || flashMsg.error) {
            const timer = setTimeout(() => setFlashMsg({}), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMsg]);

    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        role: user.role,
        nis_nip: user.nis_nip,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.users.update', user.id));
    };

    const inputClass = (field) =>
        `w-full px-4 py-3 rounded-xl border text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
            errors[field]
                ? 'border-rose-300 bg-rose-50 focus:ring-rose-300 text-rose-800'
                : 'border-slate-200 bg-white focus:ring-violet-300 focus:border-violet-400 text-slate-800'
        }`;

    const ROLE_COLOR = {
        admin: 'bg-violet-100 text-violet-700 border-violet-200',
        guru: 'bg-blue-100 text-blue-700 border-blue-200',
        siswa: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    };
    const ROLE_LABEL = { admin: 'Admin', guru: 'Guru', siswa: 'Siswa' };

    return (
        <AppLayout>
            <Head title={`Edit: ${user.name}`} />

            <div className="max-w-xl mx-auto space-y-6">
                {/* Flash */}
                {flashMsg.success && (
                    <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium">
                        <svg className="w-5 h-5 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {flashMsg.success}
                    </div>
                )}

                {/* Breadcrumb + Header */}
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <Link href={route('admin.users.index')} className="hover:text-slate-800 transition-colors">
                            Manajemen Pengguna
                        </Link>
                        <svg className="w-3.5 h-3.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-700 font-semibold truncate">Edit: {user.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base ${ROLE_COLOR[user.role]}`}>
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">{user.name}</h1>
                            <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full ${ROLE_COLOR[user.role]}`}>
                                {ROLE_LABEL[user.role]}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Info Read-only badge status */}
                <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium ${
                    user.is_active
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-amber-50 border-amber-200 text-amber-700'
                }`}>
                    <span className={`w-2 h-2 rounded-full ${user.is_active ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                    {user.is_active ? 'Akun aktif' : 'Akun dinonaktifkan'}
                    <span className="text-xs opacity-70 ml-auto">Toggle aktif/nonaktif dari halaman daftar pengguna</span>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
                    <p className="text-xs text-slate-400 mb-5 font-medium">
                        ⚠ Perubahan password tidak dilakukan di sini. Gunakan fitur "Reset Password" yang terpisah.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Nama */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Nama Lengkap <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className={inputClass('name')}
                            />
                            {errors.name && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                Email <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className={inputClass('email')}
                            />
                            {errors.email && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.email}</p>}
                        </div>

                        {/* Role — admin tidak bisa diubah ke role lain */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                Role <span className="text-rose-500">*</span>
                            </label>
                            {user.role === 'admin' ? (
                                <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-500 font-medium">
                                    Admin (tidak dapat diubah)
                                </div>
                            ) : (
                                <div className="flex gap-3">
                                    {[
                                        { value: 'siswa', label: 'Siswa', color: 'emerald' },
                                        { value: 'guru', label: 'Guru', color: 'blue' },
                                    ].map((opt) => (
                                        <label
                                            key={opt.value}
                                            className={`flex-1 flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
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
                                            <p className="text-sm font-bold text-slate-800">{opt.label}</p>
                                        </label>
                                    ))}
                                </div>
                            )}
                            {errors.role && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.role}</p>}
                        </div>

                        {/* NIS/NIP */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                                {data.role === 'guru' ? 'NIP' : 'NIS'} <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.nis_nip}
                                onChange={(e) => setData('nis_nip', e.target.value)}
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
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Simpan Perubahan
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
