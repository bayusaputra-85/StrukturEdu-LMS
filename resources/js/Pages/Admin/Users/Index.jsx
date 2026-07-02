import React, { useEffect, useState } from 'react';
import AppLayout from '../../../Layouts/AppLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

const ROLE_BADGE = {
    admin: 'bg-violet-100 text-violet-700 border-violet-200',
    guru: 'bg-blue-100 text-blue-700 border-blue-200',
    siswa: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const ROLE_LABEL = { admin: 'Admin', guru: 'Guru', siswa: 'Siswa' };

export default function AdminUsersIndex() {
    const { users, filters, flash } = usePage().props;
    const [flashMsg, setFlashMsg] = useState({ success: flash?.success, error: flash?.error });
    const [search, setSearch] = useState(filters?.search || '');
    const [role, setRole] = useState(filters?.role || '');
    const [togglingId, setTogglingId] = useState(null);

    useEffect(() => {
        if (flashMsg.success || flashMsg.error) {
            const timer = setTimeout(() => setFlashMsg({}), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMsg]);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            router.get(route('admin.users.index'), { search, role }, { preserveState: true, replace: true });
        }, 350);
        return () => clearTimeout(timer);
    }, [search, role]);

    const handleToggleActive = (user) => {
        setTogglingId(user.id);
        router.patch(
            route('admin.users.toggle-active', user.id),
            {},
            {
                preserveScroll: true,
                onFinish: () => setTogglingId(null),
            }
        );
    };

    return (
        <AppLayout>
            <Head title="Manajemen Pengguna" />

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
                <div className="bg-gradient-to-br from-violet-900 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-violet-950/30">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-violet-300">Panel Admin</span>
                            <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight">Manajemen Pengguna</h1>
                            <p className="text-violet-100/80 text-sm mt-1">{users.total} pengguna terdaftar</p>
                        </div>
                        <Link
                            href={route('admin.users.create')}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-bold text-sm transition-all shadow-lg shadow-violet-950/30 shrink-0"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                            Tambah Pengguna
                        </Link>
                    </div>
                </div>

                {/* Filter bar */}
                <div className="flex flex-col sm:flex-row gap-3">
                    {/* Search */}
                    <div className="relative flex-1">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama, email, atau NIS/NIP..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 text-slate-800"
                        />
                    </div>

                    {/* Filter Role */}
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 text-slate-700 w-full sm:w-44"
                    >
                        <option value="">Semua Role</option>
                        <option value="admin">Admin</option>
                        <option value="guru">Guru</option>
                        <option value="siswa">Siswa</option>
                    </select>
                </div>

                {/* Tabel */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    {users.data.length === 0 ? (
                        <div className="text-center py-16 text-slate-400">
                            <svg className="w-10 h-10 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <p className="font-semibold text-sm">Tidak ada pengguna ditemukan</p>
                            <p className="text-xs mt-1">Coba ubah filter pencarian</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Nama</th>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Email</th>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-28">Role</th>
                                        <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-32">NIS / NIP</th>
                                        <th className="text-center px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-28">Status</th>
                                        <th className="text-right px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest w-24">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {users.data.map((user) => (
                                        <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    {/* Avatar initials */}
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                                        user.role === 'guru'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : user.role === 'admin'
                                                                ? 'bg-violet-100 text-violet-700'
                                                                : 'bg-emerald-100 text-emerald-700'
                                                    }`}>
                                                        {user.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-semibold text-slate-800">{user.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 text-slate-500">{user.email}</td>
                                            <td className="px-5 py-4">
                                                <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full capitalize ${ROLE_BADGE[user.role] || 'bg-slate-100 text-slate-600'}`}>
                                                    {ROLE_LABEL[user.role] || user.role}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-slate-500 font-mono text-xs">{user.nis_nip}</td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-center">
                                                    {/* Toggle switch */}
                                                    <button
                                                        id={`toggle-${user.id}`}
                                                        onClick={() => handleToggleActive(user)}
                                                        disabled={togglingId === user.id}
                                                        title={user.is_active ? 'Nonaktifkan akun' : 'Aktifkan akun'}
                                                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                                                            togglingId === user.id
                                                                ? 'cursor-wait opacity-50'
                                                                : 'cursor-pointer'
                                                        } ${
                                                            user.is_active
                                                                ? 'bg-emerald-500 focus:ring-emerald-400'
                                                                : 'bg-slate-300 focus:ring-slate-400'
                                                        }`}
                                                    >
                                                        <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                                                            user.is_active ? 'translate-x-4' : 'translate-x-0.5'
                                                        }`} />
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end">
                                                    <Link
                                                        href={route('admin.users.edit', user.id)}
                                                        className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition-colors border border-violet-100"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                        Edit
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Pagination */}
                    {users.last_page > 1 && (
                        <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                            <span>
                                Menampilkan {users.from}–{users.to} dari {users.total} pengguna
                            </span>
                            <div className="flex gap-1">
                                {users.links.map((link, i) => (
                                    <button
                                        key={i}
                                        disabled={!link.url}
                                        onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                        className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                                            link.active
                                                ? 'bg-violet-600 text-white'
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
        </AppLayout>
    );
}
