// Mock Chart Image Classifier
// Simulates ML-based chart type detection from images

import { DetectedChartResult } from '@/types';

const CHART_TYPES = [
    { name: 'Pie Chart', keywords: ['pie', 'circle', 'donut'] },
    { name: 'Bar Chart', keywords: ['bar', 'column', 'vertical'] },
    { name: 'Histogram', keywords: ['histogram', 'distribution', 'frequency'] },
    { name: 'Line Chart', keywords: ['line', 'trend', 'time'] },
    { name: 'Scatter Plot', keywords: ['scatter', 'point', 'correlation'] },
    { name: 'Box Plot', keywords: ['box', 'whisker', 'quartile'] },
    { name: 'Area Chart', keywords: ['area', 'filled', 'cumulative'] },
    { name: 'Heatmap', keywords: ['heat', 'matrix', 'color'] },
    { name: 'Violin Plot', keywords: ['violin', 'density'] },
    { name: 'Bubble Chart', keywords: ['bubble', 'size'] }
];

/**
 * Mock classifier that detects chart type from image
 * In a real implementation, this would use ML model or API
 */
export async function classifyChartImage(file: File): Promise<DetectedChartResult> {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const fileName = file.name.toLowerCase();

    // Try to detect from filename
    for (const chartType of CHART_TYPES) {
        for (const keyword of chartType.keywords) {
            if (fileName.includes(keyword)) {
                const confidence = 0.85 + Math.random() * 0.14; // 0.85-0.99
                return {
                    chartType: chartType.name,
                    confidence: Math.round(confidence * 100) / 100,
                    explanation: getExplanation(chartType.name, confidence)
                };
            }
        }
    }

    // Random detection if no keyword match
    const randomChart = CHART_TYPES[Math.floor(Math.random() * CHART_TYPES.length)];
    const confidence = 0.65 + Math.random() * 0.25; // 0.65-0.90

    return {
        chartType: randomChart.name,
        confidence: Math.round(confidence * 100) / 100,
        explanation: getExplanation(randomChart.name, confidence)
    };
}

function getExplanation(chartType: string, confidence: number): string {
    const explanations: Record<string, string> = {
        'Pie Chart': 'Detected circular segments representing proportions of a whole. Common for showing percentage distributions.',
        'Bar Chart': 'Identified vertical or horizontal bars comparing categorical data. Useful for comparing values across categories.',
        'Histogram': 'Recognized binned frequency distribution of continuous data. Shows data distribution patterns.',
        'Line Chart': 'Detected connected data points showing trends over time or continuous variables.',
        'Scatter Plot': 'Identified individual points showing relationship between two variables. Useful for correlation analysis.',
        'Box Plot': 'Recognized box-and-whisker diagram showing data distribution through quartiles.',
        'Area Chart': 'Detected filled area under line showing cumulative values over time.',
        'Heatmap': 'Identified color-coded matrix visualization showing data intensity or correlation.',
        'Violin Plot': 'Recognized distribution plot combining box plot with kernel density estimation.',
        'Bubble Chart': 'Detected scatter plot with variable-sized bubbles representing a third dimension.'
    };

    return explanations[chartType] || 'Detected chart visualization with standard formatting.';
}
