'use client';

import { DetectedChartResult } from '@/types';

interface ImageDetectionResultProps {
    result: DetectedChartResult;
}

export default function ImageDetectionResult({ result }: ImageDetectionResultProps) {
    const getConfidenceColor = (confidence: number) => {
        if (confidence >= 0.9) return 'bg-green-100 text-green-700 border-green-300';
        if (confidence >= 0.75) return 'bg-blue-100 text-blue-700 border-blue-300';
        if (confidence >= 0.6) return 'bg-amber-100 text-amber-700 border-amber-300';
        return 'bg-red-100 text-red-700 border-red-300';
    };

    const getConfidenceLabel = (confidence: number) => {
        if (confidence >= 0.9) return 'High';
        if (confidence >= 0.75) return 'Good';
        if (confidence >= 0.6) return 'Medium';
        return 'Low';
    };

    return (
        <div className="card fade-in">
            <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Detection Result</h3>
                <span className={`badge ${getConfidenceColor(result.confidence)}`}>
                    {getConfidenceLabel(result.confidence)} - {(result.confidence * 100).toFixed(0)}%
                </span>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-6">
                <div className="flex items-center gap-4">
                    <div className="text-6xl">📊</div>
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold gradient-text mb-2">
                            {result.chartType}
                        </h2>
                        <p className="text-sm text-gray-700">{result.explanation}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
