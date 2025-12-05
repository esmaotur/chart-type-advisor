'use client';

import { useState, useCallback } from 'react';

interface ImageUploaderProps {
    onFileSelect: (file: File | null) => void;
    file: File | null;
}

export default function ImageUploader({ onFileSelect, file }: ImageUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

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
        if (files && files.length > 0 && files[0].type.startsWith('image/')) {
            const file = files[0];
            onFileSelect(file);

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    }, [onFileSelect]);

    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            onFileSelect(file);

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    }, [onFileSelect]);

    const handleRemove = useCallback(() => {
        onFileSelect(null);
        setPreview(null);
    }, [onFileSelect]);

    return (
        <div className="w-full">
            {!file ? (
                <div
                    className={`upload-zone ${isDragging ? 'active' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('image-input')?.click()}
                >
                    <div className="flex flex-col items-center gap-3">
                        <div className="text-5xl">🖼️</div>
                        <div>
                            <p className="text-gray-700 font-medium">
                                Drop chart image here or <span className="text-purple-600 font-semibold">browse</span>
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                PNG, JPG, JPEG supported
                            </p>
                        </div>
                    </div>
                    <input
                        id="image-input"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </div>
            ) : (
                <div className="card-compact">
                    <div className="flex items-start gap-4">
                        {/* Image Preview */}
                        {preview && (
                            <div className="w-32 h-32 rounded-lg overflow-hidden border-2 border-purple-200 flex-shrink-0">
                                <img
                                    src={preview}
                                    alt="Chart preview"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        {/* File Info */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-medium text-gray-800">{file.name}</p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {(file.size / 1024).toFixed(2)} KB
                                    </p>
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
                    </div>
                </div>
            )}
        </div>
    );
}
