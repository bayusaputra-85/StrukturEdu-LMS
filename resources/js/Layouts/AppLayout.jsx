import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AppLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [isOpen, setIsOpen] = useState(false);

    // Dapatkan inisial nama
    const getInitials = (name) => {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
    };

    // Role badge color & label
    const getRoleBadge = (role) => {
        switch (role) {
            case 'admin':
                return {
                    label: 'Admin',
                    classes: 'bg-brand-navy text-white'
                };
            case 'guru':
                return {
                    label: 'Guru',
                    classes: 'bg-brand-navy-medium text-white'
                };
            default:
                return {
                    label: 'Siswa',
                    classes: 'bg-brand-teal text-white'
                };
        }
    };

    const badge = getRoleBadge(user?.role);

    // Menu berdasarkan role
    const getMenuItems = (role) => {
        const commonItems = [
            {
                name: 'Dashboard',
                href: `/${role}/dashboard`,
                icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                )
            }
        ];

        if (role === 'admin') {
            return [
                ...commonItems,
                {
                    name: 'Kelola Pengguna',
                    href: '/admin/users',
                    icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    ),
                },
                {
                    name: 'Kelola Bab & Materi',
                    href: '#',
                    icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    ),
                    isPlaceholder: true
                }
            ];
        } else if (role === 'guru') {
            return [
                ...commonItems,
                {
                    name: 'Bab & Materi',
                    href: '/guru/chapters',
                    icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    ),
                },
                {
                    name: 'Penilaian Tugas',
                    href: '/guru/grading',
                    icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                    ),
                }
            ];
        } else {
            return [
                ...commonItems,
                {
                    name: 'Daftar Bab & Materi',
                    href: '/siswa/chapters',
                    icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    ),
                },
                {
                    name: 'Tugas Saya',
                    href: '/siswa/progress',
                    icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    ),
                }
            ];
        }
    };

    const menuItems = getMenuItems(user?.role || 'siswa');

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shrink-0 border-r border-slate-800">
                <div className="p-6 flex items-center gap-3 border-b border-slate-800">
                    <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white shadow-lg shadow-emerald-950/30">
                        S
                    </div>
                    <div>
                        <h1 className="font-bold text-lg leading-none text-white">StrukturEdu</h1>
                        <span className="text-xs text-slate-400 font-medium">LMS DPIB SMK 4</span>
                    </div>
                </div>

                <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {menuItems.map((item, idx) => (
                        <div key={idx}>
                            {item.isPlaceholder ? (
                                <div className="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-lg cursor-not-allowed">
                                    {item.icon}
                                    <span className="font-medium text-sm">{item.name}</span>
                                    <span className="text-[10px] ml-auto bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono uppercase">Soon</span>
                                </div>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all duration-200"
                                >
                                    {item.icon}
                                    <span className="font-medium text-sm">{item.name}</span>
                                </Link>
                            )}
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-slate-800 bg-slate-950/40">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-semibold text-white border border-slate-600">
                            {getInitials(user?.name)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-semibold truncate text-white">{user?.name}</p>
                            <span className={`inline-block text-[10px] font-bold border px-2 py-0.5 rounded-full mt-1 ${badge.classes}`}>
                                {badge.label}
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/profile"
                        className="w-full flex items-center gap-2 py-2 px-3 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg text-sm font-medium transition-all duration-200 mb-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profil Saya
                    </Link>

                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-rose-950/20 text-rose-400 hover:bg-rose-900/40 border border-rose-900/30 hover:border-rose-900/50 rounded-lg text-sm font-medium transition-all duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Keluar
                    </Link>
                </div>
            </aside>

            {/* Mobile Sidebar Back Drop */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden transition-opacity duration-300"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Mobile */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 text-white border-r border-slate-800 transform transition-transform duration-300 ease-in-out md:hidden ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="p-6 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white shadow-lg">
                            S
                        </div>
                        <div>
                            <h1 className="font-bold text-lg leading-none text-white">StrukturEdu</h1>
                            <span className="text-xs text-slate-400 font-medium">LMS DPIB SMK 4</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-slate-400 hover:text-white p-1"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {menuItems.map((item, idx) => (
                        <div key={idx}>
                            {item.isPlaceholder ? (
                                <div className="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-lg cursor-not-allowed">
                                    {item.icon}
                                    <span className="font-medium text-sm">{item.name}</span>
                                    <span className="text-[10px] ml-auto bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono uppercase">Soon</span>
                                </div>
                            ) : (
                                <Link
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all duration-200"
                                >
                                    {item.icon}
                                    <span className="font-medium text-sm">{item.name}</span>
                                </Link>
                            )}
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-slate-800 bg-slate-950/40">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-semibold text-white border border-slate-600">
                            {getInitials(user?.name)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-semibold truncate text-white">{user?.name}</p>
                            <span className={`inline-block text-[10px] font-bold border px-2 py-0.5 rounded-full mt-1 ${badge.classes}`}>
                                {badge.label}
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/profile"
                        onClick={() => setIsOpen(false)}
                        className="w-full flex items-center gap-2 py-2 px-3 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg text-sm font-medium transition-all duration-200 mb-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profil Saya
                    </Link>

                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-rose-950/20 text-rose-400 hover:bg-rose-900/40 border border-rose-900/30 hover:border-rose-900/50 rounded-lg text-sm font-medium transition-all duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Keluar
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header Topbar */}
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0 shadow-sm shadow-slate-100">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsOpen(true)}
                            className="md:hidden text-slate-600 hover:text-slate-900 focus:outline-none p-1"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <h2 className="hidden md:block text-slate-800 font-semibold text-sm">
                            Selamat Datang, {user?.name}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline text-xs text-slate-500 font-medium bg-slate-100 border border-slate-200/60 rounded px-2.5 py-1">
                            NIP/NIS: {user?.nis_nip}
                        </span>
                        <div className="md:hidden flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-semibold text-white">
                                {getInitials(user?.name)}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Slot Content */}
                <main className="flex-1 overflow-auto p-6 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
