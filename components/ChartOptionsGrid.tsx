'use client';

import { ChartOption, ChartType } from '@/types';
import { CHART_OPTIONS } from '@/lib/chartOptions';

interface ChartOptionsGridProps {
    onSelectChart: (type: ChartType) => void;
    selectedChart: ChartType | null;
}

export default function ChartOptionsGrid({ onSelectChart, selectedChart }: ChartOptionsGridProps) {
    return (
        <div className="card fade-in">
            <h3 className="section-title">Select a Visualization</h3>
            <p className="section-subtitle">Choose from 10 chart types</p>

            {/* 5x2 Grid Layout */}
            <div className="grid grid-cols-5 gap-4">
                {CHART_OPTIONS.map((option) => (
                    <div
                        key={option.type}
                        onClick={() => onSelectChart(option.type)}
                        className={`group relative cursor-pointer transition-all duration-300 ${selectedChart === option.type
                                ? 'transform scale-105'
                                : 'hover:transform hover:scale-105'
                            }`}
                    >
                        {/* Card */}
                        <div
                            className={`card-compact h-full flex flex-col items-center text-center p-4 transition-all duration-300 ${selectedChart === option.type
                                    ? 'bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-400 shadow-lg shadow-purple-200'
                                    : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-md'
                                }`}
                        >
                            {/* Icon */}
                            <div className={`text-4xl mb-2 transition-transform duration-300 ${selectedChart === option.type ? 'transform scale-110' : 'group-hover:transform group-hover:scale-110'
                                }`}>
                                {option.icon}
                            </div>

                            {/* Name */}
                            <h4 className={`font-semibold text-sm mb-2 transition-colors ${selectedChart === option.type ? 'text-purple-700' : 'text-gray-800'
                                }`}>
                                {option.name}
                            </h4>

                            {/* Description */}
                            <p className="text-xs text-gray-600 line-clamp-3 mb-3 flex-1">
                                {option.description}
                            </p>

                            {/* Select Indicator */}
                            {selectedChart === option.type && (
                                <div className="absolute top-2 right-2">
                                    <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
