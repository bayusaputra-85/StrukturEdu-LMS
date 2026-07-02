import React, { useState } from 'react';

export default function BulkActionOverlay({ selectedCount, onSubmit, onClear }) {
    if (selectedCount === 0) return null;

    const [score, setScore] = useState('');
    const [feedback, setFeedback] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (score === '') return;

        const confirmSubmit = window.confirm(`Beri nilai massal ${score} ke ${selectedCount} tugas?`);
        if (confirmSubmit) {
            onSubmit(parseInt(score, 10), feedback);
            // Reset state
            setScore('');
            setFeedback('');
            setIsExpanded(false);
        }
    };

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-4">
            <div className="bg-slate-900 text-white rounded-2xl p-4 md:p-5 shadow-2xl border border-slate-800 space-y-4 transition-all duration-300">
                {/* Header / Summary */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-emerald-600 flex items-center justify-center text-[10px] font-bold">
                            {selectedCount}
                        </span>
                        <p className="text-xs font-semibold">Tugas terpilih untuk dinilai massal</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
                        >
                            {isExpanded ? 'Sembunyikan Form' : 'Beri Nilai Massal'}
                        </button>
                        <button
                            type="button"
                            onClick={onClear}
                            className="text-xs font-bold text-slate-400 hover:text-slate-300 transition-colors"
                        >
                            Batal
                        </button>
                    </div>
                </div>

                {/* Form Input (collapsible) */}
                {isExpanded && (
                    <form onSubmit={handleSubmit} className="pt-3 border-t border-slate-800 space-y-3">
                        <div className="grid grid-cols-3 gap-3">
                            <div className="col-span-1">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                    Nilai (0-100)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    required
                                    value={score}
                                    onChange={e => setScore(e.target.value)}
                                    className="block w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-bold focus:outline-none focus:border-emerald-500"
                                    placeholder="Nilai"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                    Feedback Massal (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={feedback}
                                    onChange={e => setFeedback(e.target.value)}
                                    className="block w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
                                    placeholder="Masukan tugas tuntas..."
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={score === ''}
                                className="py-1.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors shadow-md shadow-emerald-950/20"
                            >
                                Kirim Nilai Massal
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
