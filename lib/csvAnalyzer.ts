// CSV Analyzer - Parse and analyze dataset structure

import Papa from 'papaparse';
import { DatasetSummary, ColumnInfo, ColumnType } from '@/types';

/**
 * Parse CSV file and analyze its structure
 */
export async function analyzeCSV(file: File): Promise<DatasetSummary> {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            dynamicTyping: false, // Keep as strings for type detection
            skipEmptyLines: true,
            complete: (results) => {
                try {
                    const data = results.data as Record<string, string>[];
                    const columns = analyzeColumns(data);

                    resolve({
                        fileName: file.name,
                        rowCount: data.length,
                        columnCount: columns.length,
                        columns
                    });
                } catch (error) {
                    reject(error);
                }
            },
            error: (error) => {
                reject(error);
            }
        });
    });
}

/**
 * Analyze columns to detect their types
 */
function analyzeColumns(data: Record<string, string>[]): ColumnInfo[] {
    if (data.length === 0) return [];

    const columnNames = Object.keys(data[0]);

    return columnNames.map(name => {
        const values = data.map(row => row[name]).filter(v => v !== null && v !== undefined && v !== '');
        const uniqueValues = new Set(values);

        return {
            name,
            type: detectColumnType(values),
            uniqueCount: uniqueValues.size,
            sampleValues: Array.from(uniqueValues).slice(0, 5)
        };
    });
}

/**
 * Detect the type of a column based on its values
 */
function detectColumnType(values: string[]): ColumnType {
    if (values.length === 0) return 'unknown';

    // Sample first 100 values for performance
    const sample = values.slice(0, 100);

    // Check for boolean
    const booleanValues = new Set(['true', 'false', 'yes', 'no', '0', '1', 't', 'f']);
    const uniqueValues = new Set(sample.map(v => v.toLowerCase().trim()));
    if (uniqueValues.size <= 2 && Array.from(uniqueValues).every(v => booleanValues.has(v))) {
        return 'boolean';
    }

    // Check for numeric
    let numericCount = 0;
    for (const value of sample) {
        const trimmed = value.trim();
        if (trimmed === '') continue;
        if (!isNaN(Number(trimmed))) {
            numericCount++;
        }
    }

    if (numericCount / sample.length > 0.8) {
        return 'numeric';
    }

    // Check for datetime
    let dateCount = 0;
    for (const value of sample) {
        const trimmed = value.trim();
        if (trimmed === '') continue;

        // Simple date detection patterns
        const datePatterns = [
            /^\d{4}-\d{2}-\d{2}/, // YYYY-MM-DD
            /^\d{2}\/\d{2}\/\d{4}/, // MM/DD/YYYY
            /^\d{2}-\d{2}-\d{4}/, // DD-MM-YYYY
        ];

        if (datePatterns.some(pattern => pattern.test(trimmed)) || !isNaN(Date.parse(trimmed))) {
            dateCount++;
        }
    }

    if (dateCount / sample.length > 0.8) {
        return 'datetime';
    }

    // Check for categorical
    const uniqueRatio = uniqueValues.size / sample.length;
    if (uniqueRatio < 0.5) {
        return 'categorical';
    }

    // Default to categorical for text
    return 'categorical';
}

/**
 * Get summary statistics for the dataset
 */
export function getDatasetStats(summary: DatasetSummary) {
    const numericColumns = summary.columns.filter(c => c.type === 'numeric').length;
    const categoricalColumns = summary.columns.filter(c => c.type === 'categorical').length;
    const datetimeColumns = summary.columns.filter(c => c.type === 'datetime').length;
    const booleanColumns = summary.columns.filter(c => c.type === 'boolean').length;

    return {
        numericColumns,
        categoricalColumns,
        datetimeColumns,
        booleanColumns,
        totalColumns: summary.columnCount,
        totalRows: summary.rowCount
    };
}
