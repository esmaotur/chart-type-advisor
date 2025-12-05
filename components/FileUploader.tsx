'use client';

import { useState, useCallback } from 'react';

interface FileUploaderProps {
    accept: string;
    label: string;
    icon: string;
    onFileSelect: (file: File | null) => void;
    file: File | null;
}

export default function FileUploader({ accept, label, icon, onFileSelect, file }: FileUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            onFileSelect(files[0]);
        }
    }, [onFileSelect]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onFileSelect(files[0]);
        }
    }, [onFileSelect]);

    const handleRemove = useCallback(() => {
        onFileSelect(null);
    }, [onFileSelect]);

    return (
        <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2">
                {icon} {label}
            </label>

            {!file ? (
                <div
                    className={`upload-zone ${isDragging ? 'active' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById(`file-input-${label}`)?.click()}
                >
                    <div className="flex flex-col items-center gap-2.5">
                        <div className="text-4xl">{icon}</div>
                        <div>
                            <p className="text-gray-700 font-medium text-sm">
                                Drop file here or <span className="text-indigo-600 font-semibold">browse</span>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                {accept.includes('image') ? 'PNG, JPG, JPEG up to 10MB' : 'CSV files only'}
                            </p>
                        </div>
                    </div>
                    <input
                        id={`file-input-${label}`}
                        type="file"
                        accept={accept}
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </div>
            ) : (
                <div className="card-compact">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="text-2xl">{icon}</div>
                            <div>
                                <p className="font-medium text-gray-800 text-sm">{file.name}</p>
                                <p className="text-xs text-gray-500">
                                    {(file.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleRemove}
                            className="text-red-500 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                            aria-label="Remove file"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
