// TypeScript types for Chart Type Advisor

export type ColumnType = 'numeric' | 'categorical' | 'datetime' | 'boolean' | 'unknown';

export interface ColumnInfo {
    name: string;
    type: ColumnType;
    uniqueCount?: number;
    sampleValues?: string[];
}

export interface DatasetSummary {
    fileName: string;
    rowCount: number;
    columnCount: number;
    columns: ColumnInfo[];
}

export type ChartType =
    | 'bar'
    | 'histogram'
    | 'boxplot'
    | 'violin'
    | 'scatter'
    | 'line'
    | 'density'
    | 'ridgeline'
    | 'correlation'
    | 'area';

export interface ChartOption {
    type: ChartType;
    name: string;
    description: string;
    icon: string;
}

export interface CodeSnippet {
    language: 'r' | 'python';
    code: string;
}

// New types for image detection
export interface DetectedChartResult {
    chartType: string;
    confidence: number;
    explanation: string;
}
