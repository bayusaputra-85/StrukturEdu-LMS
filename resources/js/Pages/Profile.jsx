import React, { useState } from 'react';
import AppLayout from '../Layouts/AppLayout';
import { Head, useForm, usePage } from '@inertiajs/react';

const ROLE_CONFIG = {
    admin: {
        label: 'Administrator',
        classes: 'bg-blue-100 text-blue-800 border-blue-200',
        gradient: 'from-blue-900 to-slate-900',
        glow: 'bg-blue-500/10',
        accent: 'text-blue-300',
    },
    guru: {
        label: 'Guru',
        classes: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        gradient: 'from-emerald-800 to-slate-900',
        glow: 'bg-emerald-500/10',
        accent: 'text-emerald-300',
    },
    siswa: {
        label: 'Siswa',
        classes: 'bg-purple-100 text-purple-800 border-purple-200',
        gradient: 'from-purple-900 to-slate-900',
        glow: 'bg-purple-500/10',
        accent: 'text-purple-300',
    },
};

function getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

function FlashMessage({ flash }) {
    if (!flash?.success) return null;
    return (
        <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-semibold text-emerald-800">
            <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {flash.success}
        </div>
    );
}

export default function Profile({ user }) {
    const { flash } = usePage().props;
    const role = user?.role || 'siswa';
    const config = ROLE_CONFIG[role] || ROLE_CONFIG.siswa;

    const [activeTab, setActiveTab] = useState('info');

    // Form untuk update profil (nama + NIS/NIP)
    const profileForm = useForm({
        name: user?.name || '',
        nis_nip: user?.nis_nip || '',
    });

    // Form untuk ganti password
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        profileForm.patch(route('profile.update'), {
            preserveScroll: true,
        });
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        passwordForm.patch(route('profile.password'), {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    };

    const tabs = [
        { id: 'info', label: 'Informasi Profil' },
        { id: 'password', label: 'Ganti Password' },
    ];

    return (
        <AppLayout>
            <Head title="Profil Saya" />

            <div className="max-w-3xl mx-auto space-y-6">
                {/* Profile Hero */}
                <div className={`bg-gradient-to-r ${config.gradient} text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-white/5`}>
                    <div className={`absolute top-0 right-0 w-64 h-64 ${config.glow} rounded-full blur-2xl pointer-events-none`}></div>
                    <div className="relative z-10 flex items-center gap-6">
                        {/* Avatar */}
                        <div className="relative shrink-0">
                            <div className="w-20 h-20 rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl">
                                {getInitials(user?.name)}
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-slate-900 shadow"></div>
                        </div>

                        {/* Info */}
                        <div className="space-y-1.5">
                            <span className={`text-xs font-bold uppercase tracking-wider ${config.accent}`}>
                                Profil Pengguna
                            </span>
                            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
                                {user?.name}
                            </h1>
                            <div className="flex items-center gap-3 flex-wrap">
                                <span className={`inline-block text-[11px] font-bold border px-2.5 py-0.5 rounded-full ${config.classes}`}>
                                    {config.label}
                                </span>
                                <span className="text-xs text-white/60 font-medium">
                                    {user?.email}
                                </span>
                                {user?.nis_nip && (
                                    <span className="text-xs text-white/50 font-mono">
                                        NIS/NIP: {user.nis_nip}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Flash message */}
                <FlashMessage flash={flash} />

                {/* Tab Navigation */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="flex border-b border-slate-100">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 py-3.5 px-4 text-sm font-bold transition-all duration-200 ${
                                    activeTab === tab.id
                                        ? 'text-emerald-700 border-b-2 border-emerald-600 bg-emerald-50/50'
                                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="p-6 md:p-8">
                        {/* Tab: Informasi Profil */}
                        {activeTab === 'info' && (
                            <form onSubmit={handleProfileSubmit} className="space-y-6">
                                <div>
                                    <h2 className="text-base font-bold text-slate-800">Informasi Akun</h2>
                                    <p className="text-xs text-slate-400 mt-0.5">Perbarui nama lengkap dan nomor identitas Anda.</p>
                                </div>

                                {/* Email (read-only) */}
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Email (Tidak dapat diubah)
                                    </label>
                                    <div className="flex items-center gap-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500 font-medium">
                                        <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                        </svg>
                                        {user?.email}
                                    </div>
                                </div>

                                {/* Role (read-only) */}
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Role
                                    </label>
                                    <div className="flex items-center gap-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500 font-medium">
                                        <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                        {config.label}
                                    </div>
                                </div>

                                {/* Nama */}
                                <div>
                                    <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Nama Lengkap <span className="text-rose-400">*</span>
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={profileForm.data.name}
                                        onChange={e => profileForm.setData('name', e.target.value)}
                                        className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm text-slate-800 transition-colors"
                                        placeholder="Nama lengkap Anda"
                                        required
                                    />
                                    {profileForm.errors.name && (
                                        <p className="text-xs text-rose-600 font-semibold mt-1">{profileForm.errors.name}</p>
                                    )}
                                </div>

                                {/* NIS/NIP */}
                                <div>
                                    <label htmlFor="nis_nip" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        NIS / NIP
                                    </label>
                                    <input
                                        id="nis_nip"
                                        type="text"
                                        value={profileForm.data.nis_nip}
                                        onChange={e => profileForm.setData('nis_nip', e.target.value)}
                                        className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm text-slate-800 font-mono transition-colors"
                                        placeholder="Nomor induk siswa / pegawai"
                                    />
                                    {profileForm.errors.nis_nip && (
                                        <p className="text-xs text-rose-600 font-semibold mt-1">{profileForm.errors.nis_nip}</p>
                                    )}
                                </div>

                                <div className="pt-2 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={profileForm.processing}
                                        className="py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-bold transition-colors shadow-md shadow-emerald-200 flex items-center gap-2"
                                    >
                                        {profileForm.processing ? (
                                            <>
                                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                                </svg>
                                                Menyimpan...
                                            </>
                                        ) : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* Tab: Ganti Password */}
                        {activeTab === 'password' && (
                            <form onSubmit={handlePasswordSubmit} className="space-y-6">
                                <div>
                                    <h2 className="text-base font-bold text-slate-800">Ganti Password</h2>
                                    <p className="text-xs text-slate-400 mt-0.5">Pastikan password baru minimal 8 karakter dan mudah diingat namun sulit ditebak.</p>
                                </div>

                                {/* Password Lama */}
                                <div>
                                    <label htmlFor="current_password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Password Saat Ini <span className="text-rose-400">*</span>
                                    </label>
                                    <input
                                        id="current_password"
                                        type="password"
                                        value={passwordForm.data.current_password}
                                        onChange={e => passwordForm.setData('current_password', e.target.value)}
                                        className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm text-slate-800 transition-colors"
                                        placeholder="••••••••"
                                        required
                                    />
                                    {passwordForm.errors.current_password && (
                                        <p className="text-xs text-rose-600 font-semibold mt-1">{passwordForm.errors.current_password}</p>
                                    )}
                                </div>

                                {/* Password Baru */}
                                <div>
                                    <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Password Baru <span className="text-rose-400">*</span>
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        value={passwordForm.data.password}
                                        onChange={e => passwordForm.setData('password', e.target.value)}
                                        className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm text-slate-800 transition-colors"
                                        placeholder="Minimal 8 karakter"
                                        required
                                    />
                                    {passwordForm.errors.password && (
                                        <p className="text-xs text-rose-600 font-semibold mt-1">{passwordForm.errors.password}</p>
                                    )}
                                </div>

                                {/* Konfirmasi Password Baru */}
                                <div>
                                    <label htmlFor="password_confirmation" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                        Konfirmasi Password Baru <span className="text-rose-400">*</span>
                                    </label>
                                    <input
                                        id="password_confirmation"
                                        type="password"
                                        value={passwordForm.data.password_confirmation}
                                        onChange={e => passwordForm.setData('password_confirmation', e.target.value)}
                                        className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm text-slate-800 transition-colors"
                                        placeholder="Ulangi password baru"
                                        required
                                    />
                                </div>

                                {/* Tip Box */}
                                <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                                    <svg className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-xs text-amber-700 font-medium leading-relaxed">
                                        Setelah password berhasil diganti, Anda tetap akan tetap login. Gunakan password baru saat login berikutnya.
                                    </p>
                                </div>

                                <div className="pt-2 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={passwordForm.processing}
                                        className="py-2.5 px-6 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-sm font-bold transition-colors shadow-md shadow-rose-200 flex items-center gap-2"
                                    >
                                        {passwordForm.processing ? (
                                            <>
                                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                                </svg>
                                                Memperbarui...
                                            </>
                                        ) : 'Ganti Password'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
