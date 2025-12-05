'use client';

import { DatasetSummary, ColumnType } from '@/types';
import { getDatasetStats } from '@/lib/csvAnalyzer';

interface DatasetSummaryProps {
    summary: DatasetSummary;
}

export default function DatasetSummaryPanel({ summary }: DatasetSummaryProps) {
    const stats = getDatasetStats(summary);

    const getTypeColor = (type: ColumnType) => {
        const colors: Record<ColumnType, string> = {
            numeric: 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-blue-300',
            categorical: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-300',
            datetime: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-300',
            boolean: 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-700 border-amber-300',
            unknown: 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-700 border-gray-300'
        };
        return colors[type];
    };

    const getTypeIcon = (type: ColumnType) => {
        const icons: Record<ColumnType, string> = {
            numeric: '🔢',
            categorical: '🏷️',
            datetime: '📅',
            boolean: '✓',
            unknown: '❓'
        };
        return icons[type];
    };

    return (
        <div className="card fade-in">
            <h3 className="section-title">Dataset Overview</h3>
            <p className="section-subtitle">Summary statistics and column information</p>

            {/* Stats Grid - 4 columns with gradient backgrounds */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="card-compact bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">📊</span>
                        <p className="text-xs text-gray-600 font-medium">Rows</p>
                    </div>
                    <p className="text-2xl font-bold text-purple-700">{summary.rowCount.toLocaleString()}</p>
                </div>

                <div className="card-compact bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">📋</span>
                        <p className="text-xs text-gray-600 font-medium">Columns</p>
                    </div>
                    <p className="text-2xl font-bold text-indigo-700">{summary.columnCount}</p>
                </div>

                <div className="card-compact bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">🔢</span>
                        <p className="text-xs text-gray-600 font-medium">Numeric</p>
                    </div>
                    <p className="text-2xl font-bold text-blue-700">{stats.numericColumns}</p>
                </div>

                <div className="card-compact bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">🏷️</span>
                        <p className="text-xs text-gray-600 font-medium">Categorical</p>
                    </div>
                    <p className="text-2xl font-bold text-pink-700">{stats.categoricalColumns}</p>
                </div>
            </div>

            {/* Columns List - Modern Card Design */}
            <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="text-lg">📑</span>
                    Column Details
                </h4>
                <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                    {summary.columns.map((column, index) => (
                        <div
                            key={index}
                            className="group relative bg-white border border-gray-200 rounded-lg p-3 hover:border-purple-300 hover:shadow-md transition-all duration-200"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-2 flex-1">
                                    <span className="text-xl mt-0.5">{getTypeIcon(column.type)}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-sm text-gray-800 truncate">{column.name}</p>
                                        {column.uniqueCount && (
                                            <p className="text-xs text-gray-500 mt-0.5">
                                                {column.uniqueCount} unique values
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getTypeColor(column.type)} whitespace-nowrap ml-2`}>
                                    {column.type}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
