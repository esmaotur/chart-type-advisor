'use client';

import { useState } from 'react';

interface CodeViewerProps {
    rCode: string;
    pythonCode: string;
    chartName: string;
}

export default function CodeViewer({ rCode, pythonCode, chartName }: CodeViewerProps) {
    const [activeTab, setActiveTab] = useState<'r' | 'python'>('r');
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        const code = activeTab === 'r' ? rCode : pythonCode;
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="card fade-in">
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h3 className="section-title">Code Example</h3>
                    <p className="text-xs text-gray-500">{chartName}</p>
                </div>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition-colors border border-indigo-200 text-xs"
                >
                    {copied ? (
                        <>
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">Copied</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <span className="font-medium">Copy</span>
                        </>
                    )}
                </button>
            </div>

            {/* Tabs */}
            <div className="tab-list">
                <button
                    onClick={() => setActiveTab('r')}
                    className={`tab ${activeTab === 'r' ? 'active' : ''}`}
                >
                    R
                </button>
                <button
                    onClick={() => setActiveTab('python')}
                    className={`tab ${activeTab === 'python' ? 'active' : ''}`}
                >
                    Python
                </button>
            </div>

            {/* Code Block */}
            <div className="code-block">
                <pre className="text-xs leading-relaxed">
                    <code>{activeTab === 'r' ? rCode : pythonCode}</code>
                </pre>
            </div>

            {/* Minimal Info */}
            <div className="mt-2 text-xs text-gray-500">
                Update file path and column names for your dataset
            </div>
        </div>
    );
}
