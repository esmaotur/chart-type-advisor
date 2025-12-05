// Chart Recommender - Suggest suitable chart types based on dataset structure

import { DatasetSummary, ChartRecommendation, ChartType } from '@/types';
import { getDatasetStats } from './csvAnalyzer';

/**
 * Recommend suitable chart types based on dataset structure
 */
export function recommendCharts(datasetSummary: DatasetSummary): ChartRecommendation[] {
    const stats = getDatasetStats(datasetSummary);
    const recommendations: ChartRecommendation[] = [];

    const numericCols = datasetSummary.columns.filter(c => c.type === 'numeric');
    const categoricalCols = datasetSummary.columns.filter(c => c.type === 'categorical');
    const datetimeCols = datasetSummary.columns.filter(c => c.type === 'datetime');

    // Histogram - for numeric columns
    if (stats.numericColumns > 0) {
        recommendations.push({
            chartType: 'histogram',
            name: 'Histogram',
            description: 'Show distribution of numeric values',
            rationale: `Perfect for visualizing the distribution of ${numericCols[0].name}`,
            suitabilityScore: 95,
            requiredColumns: { x: numericCols[0].name }
        });
    }

    // Density Plot - for numeric columns
    if (stats.numericColumns > 0) {
        recommendations.push({
            chartType: 'density',
            name: 'Density Plot',
            description: 'Smooth probability distribution',
            rationale: `Visualize smooth distribution curve for ${numericCols[0].name}`,
            suitabilityScore: 90,
            requiredColumns: { x: numericCols[0].name }
        });
    }

    // Bar Plot - for categorical columns
    if (stats.categoricalColumns > 0) {
        recommendations.push({
            chartType: 'bar',
            name: 'Bar Plot',
            description: 'Compare categorical data',
            rationale: `Compare counts or values across ${categoricalCols[0].name} categories`,
            suitabilityScore: 92,
            requiredColumns: { x: categoricalCols[0].name }
        });
    }

    // Boxplot - numeric by categorical
    if (stats.numericColumns > 0 && stats.categoricalColumns > 0) {
        recommendations.push({
            chartType: 'boxplot',
            name: 'Box Plot',
            description: 'Distribution by category',
            rationale: `Compare ${numericCols[0].name} distribution across ${categoricalCols[0].name} groups`,
            suitabilityScore: 94,
            requiredColumns: {
                x: categoricalCols[0].name,
                y: numericCols[0].name
            }
        });
    }

    // Violin Plot - numeric by categorical
    if (stats.numericColumns > 0 && stats.categoricalColumns > 0) {
        recommendations.push({
            chartType: 'violin',
            name: 'Violin Plot',
            description: 'Density + box plot by category',
            rationale: `Show detailed distribution of ${numericCols[0].name} across ${categoricalCols[0].name}`,
            suitabilityScore: 91,
            requiredColumns: {
                x: categoricalCols[0].name,
                y: numericCols[0].name
            }
        });
    }

    // Ridgeline - numeric by categorical (multiple categories)
    if (stats.numericColumns > 0 && stats.categoricalColumns > 0) {
        const catCol = categoricalCols[0];
        if (catCol.uniqueCount && catCol.uniqueCount >= 3) {
            recommendations.push({
                chartType: 'ridgeline',
                name: 'Ridgeline Plot',
                description: 'Multiple density distributions',
                rationale: `Compare ${numericCols[0].name} distributions across ${catCol.uniqueCount} ${catCol.name} categories`,
                suitabilityScore: 88,
                requiredColumns: {
                    x: numericCols[0].name,
                    group: catCol.name
                }
            });
        }
    }

    // Scatter Plot - two numeric columns
    if (stats.numericColumns >= 2) {
        recommendations.push({
            chartType: 'scatter',
            name: 'Scatter Plot',
            description: 'Relationship between two variables',
            rationale: `Explore relationship between ${numericCols[0].name} and ${numericCols[1].name}`,
            suitabilityScore: 93,
            requiredColumns: {
                x: numericCols[0].name,
                y: numericCols[1].name
            }
        });
    }

    // Line Plot - datetime or sequential data
    if (stats.datetimeColumns > 0 && stats.numericColumns > 0) {
        recommendations.push({
            chartType: 'line',
            name: 'Line Plot',
            description: 'Trends over time',
            rationale: `Show ${numericCols[0].name} trends over ${datetimeCols[0].name}`,
            suitabilityScore: 95,
            requiredColumns: {
                x: datetimeCols[0].name,
                y: numericCols[0].name
            }
        });
    } else if (stats.numericColumns >= 2) {
        // Line plot can also work for sequential numeric data
        recommendations.push({
            chartType: 'line',
            name: 'Line Plot',
            description: 'Sequential trends',
            rationale: `Visualize ${numericCols[1].name} progression`,
            suitabilityScore: 85,
            requiredColumns: {
                x: numericCols[0].name,
                y: numericCols[1].name
            }
        });
    }

    // Heatmap - multiple numeric columns or categorical matrix
    if (stats.numericColumns >= 3) {
        recommendations.push({
            chartType: 'heatmap',
            name: 'Heatmap',
            description: 'Data matrix visualization',
            rationale: `Visualize patterns across multiple numeric variables`,
            suitabilityScore: 87,
            requiredColumns: {}
        });
    }

    // Correlation Matrix - multiple numeric columns
    if (stats.numericColumns >= 3) {
        recommendations.push({
            chartType: 'correlation',
            name: 'Correlation Matrix',
            description: 'Variable relationships',
            rationale: `Analyze correlations between ${stats.numericColumns} numeric variables`,
            suitabilityScore: 90,
            requiredColumns: {}
        });
    }

    // Sort by suitability score
    return recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
}

/**
 * Get icon emoji for chart type
 */
export function getChartIcon(chartType: ChartType): string {
    const icons: Record<ChartType, string> = {
        boxplot: '📊',
        violin: '🎻',
        ridgeline: '⛰️',
        heatmap: '🔥',
        histogram: '📊',
        density: '〰️',
        scatter: '⚫',
        line: '📈',
        bar: '📊',
        correlation: '🔗'
    };
    return icons[chartType];
}
