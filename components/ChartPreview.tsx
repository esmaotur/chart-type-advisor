'use client';

import { useEffect, useRef } from 'react';
import { ChartType } from '@/types';
import { generateChartPreview } from '@/lib/chartPreview';
import { getChartOption } from '@/lib/chartOptions';

interface ChartPreviewProps {
    chartType: ChartType;
}

export default function ChartPreview({ chartType }: ChartPreviewProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const chartOption = getChartOption(chartType);

    useEffect(() => {
        if (canvasRef.current) {
            generateChartPreview(chartType, canvasRef.current.id);
        }
    }, [chartType]);

    return (
        <div className="card fade-in">
            <h3 className="section-title">Chart Preview</h3>
            <p className="section-subtitle">Simulated visualization - {chartOption?.name}</p>

            <div className="bg-white border border-gray-200 rounded-lg p-4 flex justify-center items-center">
                <canvas
                    ref={canvasRef}
                    id="chart-preview-canvas"
                    className="max-w-full"
                />
            </div>

            <div className="mt-3 text-xs text-gray-500 text-center">
                This is a placeholder preview. Real charts will be generated using your data with R or Python.
            </div>
        </div>
    );
}
