import React from 'react';

export default function SubmissionHistory({ history = [] }) {
    if (history.length === 0) {
        return (
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-6 text-center text-slate-400">
                <svg className="w-8 h-8 mx-auto mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-xs font-semibold">Belum ada riwayat pengiriman.</p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden border border-slate-100 rounded-2xl bg-white shadow-sm">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/55 flex items-center justify-between">
                <h4 className="font-bold text-slate-800 text-sm">Riwayat Pengumpulan</h4>
                <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
                    {history.length} Percobaan
                </span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase bg-slate-50/20">
                            <th className="px-5 py-3 w-20">Percobaan</th>
                            <th className="px-5 py-3">Nama File</th>
                            <th className="px-5 py-3 w-40">Tanggal Kirim</th>
                            <th className="px-5 py-3 w-36">Status / Nilai</th>
                            <th className="px-5 py-3">Feedback Guru</th>
                            <th className="px-5 py-3 w-24 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                        {history.map((submission) => {
                            const isGraded = submission.score !== null && submission.score !== undefined;
                            const isPassed = isGraded && submission.score >= 70;

                            let statusBadge = (
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/50">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                    Menunggu
                                </span>
                            );

                            if (isGraded) {
                                statusBadge = isPassed ? (
                                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                                        Nilai: {submission.score} (Lulus)
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/50">
                                        Nilai: {submission.score} (Remedi)
                                    </span>
                                );
                            }

                            return (
                                <tr key={submission.id} className={`hover:bg-slate-50/30 transition-colors ${submission.is_latest ? 'bg-blue-50/10' : ''}`}>
                                    <td className="px-5 py-3 font-semibold text-slate-500">
                                        Ke-{submission.attempt_number}
                                        {submission.is_latest && (
                                            <span className="block text-[8px] font-bold text-blue-500 uppercase mt-0.5">Terbaru</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="flex items-center gap-2 max-w-xs sm:max-w-sm md:max-w-md">
                                            <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            <span className="truncate font-medium text-slate-700" title={submission.original_filename}>
                                                {submission.original_filename}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3 text-slate-500 font-medium">
                                        {new Date(submission.submitted_at).toLocaleDateString('id-ID', {
                                            day: 'numeric', month: 'short', year: 'numeric'
                                        })}, {new Date(submission.submitted_at).toLocaleTimeString('id-ID', {
                                            hour: '2-digit', minute: '2-digit'
                                        })}
                                    </td>
                                    <td className="px-5 py-3 font-semibold">
                                        {statusBadge}
                                    </td>
                                    <td className="px-5 py-3 text-slate-600 italic leading-relaxed font-medium">
                                        {submission.feedback || <span className="text-slate-400">—</span>}
                                    </td>
                                    <td className="px-5 py-3 text-right">
                                        <a
                                            href={`/siswa/submissions/${submission.id}/download`}
                                            className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-800 transition-colors"
                                            title="Unduh File"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            Unduh
                                        </a>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
