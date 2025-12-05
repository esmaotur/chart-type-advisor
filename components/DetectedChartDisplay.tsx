'use client';

import { DetectedChart } from '@/types';
import { getChartTypeName } from '@/lib/notebookLM';

interface DetectedChartDisplayProps {
    detectedChart: DetectedChart;
}

export default function DetectedChartDisplay({ detectedChart }: DetectedChartDisplayProps) {
    return (
        <div className="card fade-in">
            <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Detected Chart Type</h3>
                <span className="badge badge-sm">
                    {detectedChart.confidence}% confidence
                </span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-violet-50 rounded-lg border border-blue-100">
                <div className="text-5xl">📊</div>
                <div className="flex-1">
                    <h2 className="text-2xl font-semibold gradient-text mb-1">
                        {getChartTypeName(detectedChart.chartType)}
                    </h2>
                    <p className="text-sm text-gray-600">{detectedChart.description}</p>
                </div>
            </div>
        </div>
    );
}
