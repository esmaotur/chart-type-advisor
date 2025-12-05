'use client';

import { ChartRecommendation } from '@/types';
import { getChartIcon } from '@/lib/chartRecommender';

interface RecommendedChartsProps {
    recommendations: ChartRecommendation[];
    onSelectChart: (recommendation: ChartRecommendation) => void;
    selectedChart: ChartRecommendation | null;
}

export default function RecommendedCharts({ recommendations, onSelectChart, selectedChart }: RecommendedChartsProps) {
    const getSuitabilityColor = (score: number) => {
        if (score >= 90) return 'from-green-300 to-emerald-400';
        if (score >= 80) return 'from-blue-300 to-indigo-400';
        if (score >= 70) return 'from-amber-300 to-orange-400';
        return 'from-gray-300 to-slate-400';
    };

    return (
        <div className="card fade-in">
            <h3 className="section-title">Recommended Charts</h3>
            <p className="section-subtitle">Select a chart type to view code</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {recommendations.map((rec, index) => (
                    <div
                        key={index}
                        onClick={() => onSelectChart(rec)}
                        className={`card-compact cursor-pointer transition-all ${selectedChart?.chartType === rec.chartType
                                ? 'border-indigo-300 bg-indigo-50 shadow-md'
                                : 'border-gray-200 hover:border-indigo-200 hover:shadow-sm'
                            }`}
                    >
                        {/* Chart Icon and Name */}
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">{getChartIcon(rec.chartType)}</span>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-gray-800 text-sm">{rec.name}</h4>
                            </div>
                            {/* Suitability Score Badge */}
                            <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                                {rec.suitabilityScore}%
                            </span>
                        </div>

                        {/* Rationale */}
                        <p className="text-xs text-gray-600 mb-2 line-clamp-2">{rec.rationale}</p>

                        {/* Required Columns - Pill Badges */}
                        {Object.keys(rec.requiredColumns).length > 0 && (
                            <div className="flex flex-wrap gap-1">
                                {rec.requiredColumns.x && (
                                    <span className="pill bg-blue-50 text-blue-600 border-blue-200 text-xs">
                                        X: {rec.requiredColumns.x}
                                    </span>
                                )}
                                {rec.requiredColumns.y && (
                                    <span className="pill bg-purple-50 text-purple-600 border-purple-200 text-xs">
                                        Y: {rec.requiredColumns.y}
                                    </span>
                                )}
                                {rec.requiredColumns.group && (
                                    <span className="pill bg-pink-50 text-pink-600 border-pink-200 text-xs">
                                        {rec.requiredColumns.group}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
