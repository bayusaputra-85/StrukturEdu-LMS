import React, { useState, useRef } from 'react';
import { useForm } from '@inertiajs/react';

const MATERIAL_TYPES = [
    {
        key: 'text',
        label: 'Teks',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M4 6h16M4 10h16M4 14h10M4 18h10" />
            </svg>
        ),
        color: 'blue',
    },
    {
        key: 'pdf',
        label: 'PDF',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        color: 'rose',
    },
    {
        key: 'video_url',
        label: 'Video YouTube',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: 'purple',
    },
    {
        key: 'file',
        label: 'File Teknik',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
        ),
        color: 'amber',
    },
];

const COLOR_MAP = {
    blue: {
        active: 'bg-blue-600 text-white shadow-md shadow-blue-200',
        inactive: 'bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-700 border border-slate-200',
    },
    rose: {
        active: 'bg-rose-600 text-white shadow-md shadow-rose-200',
        inactive: 'bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200',
    },
    purple: {
        active: 'bg-purple-600 text-white shadow-md shadow-purple-200',
        inactive: 'bg-slate-50 text-slate-600 hover:bg-purple-50 hover:text-purple-700 border border-slate-200',
    },
    amber: {
        active: 'bg-amber-500 text-white shadow-md shadow-amber-200',
        inactive: 'bg-slate-50 text-slate-600 hover:bg-amber-50 hover:text-amber-700 border border-slate-200',
    },
};

/**
 * Ekstrak YouTube video ID dari berbagai format URL
 */
function extractYoutubeId(url) {
    const match = url?.match(
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
    );
    return match ? match[1] : null;
}

/**
 * Form tambah/edit materi.
 *
 * @param {object} props
 * @param {number} props.chapterId
 * @param {number} props.nextOrder - Saran urutan materi berikutnya
 * @param {Function} props.onCancel
 */
export default function MaterialForm({ chapterId, nextOrder = 1, onCancel }) {
    const [selectedType, setSelectedType] = useState('text');
    const [previewId, setPreviewId] = useState(null);
    const fileRef = useRef(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        type: 'text',
        order_number: nextOrder,
        content: '',
        external_url: '',
        file: null,
    });

    const handleTypeChange = (type) => {
        setSelectedType(type);
        setData('type', type);
        setPreviewId(null);
        // Reset file input
        if (fileRef.current) {
            fileRef.current.value = '';
        }
        setData('file', null);
    };

    const handleUrlChange = (e) => {
        const url = e.target.value;
        setData('external_url', url);
        setPreviewId(extractYoutubeId(url));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('guru.materials.store', chapterId), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setSelectedType('text');
                setPreviewId(null);
                if (fileRef.current) {
                    fileRef.current.value = '';
                }
            },
        });
    };

    const inputClass = (field) =>
        `w-full px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors focus:outline-none focus:ring-2 ${
            errors[field]
                ? 'border-rose-300 bg-rose-50 focus:ring-rose-300 text-rose-800'
                : 'border-slate-200 bg-white focus:ring-blue-300 focus:border-blue-400 text-slate-800'
        }`;

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Pilihan tipe materi */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                    Tipe Materi
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {MATERIAL_TYPES.map((mt) => {
                        const colorScheme = COLOR_MAP[mt.color];
                        const isActive = selectedType === mt.key;
                        return (
                            <button
                                key={mt.key}
                                type="button"
                                onClick={() => handleTypeChange(mt.key)}
                                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                                    isActive ? colorScheme.active : colorScheme.inactive
                                }`}
                            >
                                {mt.icon}
                                {mt.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Judul materi */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Judul Materi <span className="text-rose-500">*</span>
                </label>
                <input
                    type="text"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    placeholder="Contoh: Pengantar Koordinat AutoCAD"
                    className={inputClass('title')}
                />
                {errors.title && (
                    <p className="text-xs text-rose-600 mt-1 font-medium">{errors.title}</p>
                )}
            </div>

            {/* Nomor urut */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Nomor Urut <span className="text-rose-500">*</span>
                </label>
                <input
                    type="number"
                    min="1"
                    value={data.order_number}
                    onChange={(e) => setData('order_number', parseInt(e.target.value))}
                    className={`${inputClass('order_number')} w-24`}
                />
                {errors.order_number && (
                    <p className="text-xs text-rose-600 mt-1 font-medium">{errors.order_number}</p>
                )}
            </div>

            {/* Konten berdasarkan tipe */}
            {selectedType === 'text' && (
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Konten Teks <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                        rows={8}
                        value={data.content}
                        onChange={(e) => setData('content', e.target.value)}
                        placeholder="Tuliskan materi pembelajaran di sini. HTML dasar didukung."
                        className={`${inputClass('content')} resize-y min-h-[160px] font-mono text-sm`}
                    />
                    <p className="text-[10px] text-slate-400 mt-1 font-medium">
                        Mendukung tag HTML dasar: &lt;b&gt;, &lt;i&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;, &lt;p&gt;
                    </p>
                    {errors.content && (
                        <p className="text-xs text-rose-600 mt-1 font-medium">{errors.content}</p>
                    )}
                </div>
            )}

            {(selectedType === 'pdf' || selectedType === 'file') && (
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        Upload File {selectedType === 'pdf' ? '(PDF)' : '(.pdf, .dwg, .skp, .zip, .rar)'}
                        <span className="text-rose-500"> *</span>
                    </label>
                    <div
                        className="border-2 border-dashed border-slate-200 rounded-xl p-5 text-center hover:border-blue-300 transition-colors cursor-pointer bg-slate-50"
                        onClick={() => fileRef.current?.click()}
                    >
                        {data.file ? (
                            <div className="flex items-center gap-2 justify-center text-slate-700">
                                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-sm font-semibold truncate max-w-xs">{data.file.name}</span>
                                <span className="text-xs text-slate-400">
                                    ({(data.file.size / 1024 / 1024).toFixed(2)} MB)
                                </span>
                            </div>
                        ) : (
                            <>
                                <svg className="w-8 h-8 text-slate-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                </svg>
                                <p className="text-sm text-slate-500 font-medium">Klik untuk pilih file</p>
                                <p className="text-xs text-slate-400 mt-0.5">Maks. 50MB</p>
                            </>
                        )}
                    </div>
                    <input
                        ref={fileRef}
                        type="file"
                        className="hidden"
                        accept={selectedType === 'pdf' ? '.pdf' : '.pdf,.dwg,.skp,.zip,.rar'}
                        onChange={(e) => setData('file', e.target.files[0] || null)}
                    />
                    {errors.file && (
                        <p className="text-xs text-rose-600 mt-1 font-medium">{errors.file}</p>
                    )}
                </div>
            )}

            {selectedType === 'video_url' && (
                <div className="space-y-3">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                            URL Video YouTube <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="url"
                            value={data.external_url}
                            onChange={handleUrlChange}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className={inputClass('external_url')}
                        />
                        {errors.external_url && (
                            <p className="text-xs text-rose-600 mt-1 font-medium">{errors.external_url}</p>
                        )}
                    </div>

                    {/* Live preview */}
                    {previewId && (
                        <div className="rounded-xl overflow-hidden bg-slate-900 shadow-lg aspect-video">
                            <iframe
                                src={`https://www.youtube.com/embed/${previewId}`}
                                title="Preview Video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            />
                        </div>
                    )}
                    {data.external_url && !previewId && (
                        <p className="text-xs text-amber-600 font-medium bg-amber-50 px-3 py-2 rounded-lg border border-amber-200">
                            ⚠ URL tidak dikenali sebagai YouTube. Pastikan format: youtube.com/watch?v=... atau youtu.be/...
                        </p>
                    )}
                </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
                <button
                    type="submit"
                    disabled={processing}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-all shadow-md shadow-emerald-200"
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
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Tambah Materi
                        </>
                    )}
                </button>
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                    >
                        Batal
                    </button>
                )}
            </div>
        </form>
    );
}
