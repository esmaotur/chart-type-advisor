// Fixed 10 Chart Options

import { ChartOption, ChartType } from '@/types';

export const CHART_OPTIONS: ChartOption[] = [
    {
        type: 'bar',
        name: 'Bar Plot',
        description: 'Compare categorical data with vertical or horizontal bars showing frequencies or values.',
        icon: '📊'
    },
    {
        type: 'histogram',
        name: 'Histogram',
        description: 'Display the distribution of continuous numerical data using bins and frequencies.',
        icon: '📈'
    },
    {
        type: 'boxplot',
        name: 'Box Plot',
        description: 'Show data distribution through quartiles, highlighting median, outliers, and spread.',
        icon: '📦'
    },
    {
        type: 'violin',
        name: 'Violin Plot',
        description: 'Combine box plot with kernel density estimation to show distribution shape.',
        icon: '🎻'
    },
    {
        type: 'scatter',
        name: 'Scatter Plot',
        description: 'Visualize relationships between two continuous variables using points.',
        icon: '⚫'
    },
    {
        type: 'line',
        name: 'Line Plot',
        description: 'Show trends and changes over time or continuous sequences with connected points.',
        icon: '📉'
    },
    {
        type: 'density',
        name: 'Density Plot',
        description: 'Display smooth probability distribution curves for continuous data.',
        icon: '〰️'
    },
    {
        type: 'ridgeline',
        name: 'Ridgeline Plot',
        description: 'Compare multiple distributions stacked vertically with overlapping density curves.',
        icon: '⛰️'
    },
    {
        type: 'correlation',
        name: 'Correlation Heatmap',
        description: 'Visualize correlation matrix between numerical variables using color intensity.',
        icon: '🔥'
    },
    {
        type: 'area',
        name: 'Area Plot',
        description: 'Show cumulative totals over time with filled areas under the line.',
        icon: '📐'
    }
];

export function getChartOption(type: ChartType): ChartOption | undefined {
    return CHART_OPTIONS.find(option => option.type === type);
}
