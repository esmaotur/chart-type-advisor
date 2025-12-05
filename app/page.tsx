'use client';

import { useState } from 'react';
import ImageUploader from '@/components/ImageUploader';
import CSVUploader from '@/components/CSVUploader';
import DatasetSummaryPanel from '@/components/DatasetSummaryPanel';
import ChartOptionsGrid from '@/components/ChartOptionsGrid';
import ChartPreview from '@/components/ChartPreview';
import CodeViewer from '@/components/CodeViewer';
import ImageDetectionResult from '@/components/ImageDetectionResult';
import { analyzeCSV } from '@/lib/csvAnalyzer';
import { generateCode } from '@/lib/codeTemplates';
import { classifyChartImage } from '@/lib/imageClassifier';
import { DatasetSummary, ChartType, DetectedChartResult } from '@/types';

export default function Home() {
  // CSV workflow state
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [datasetSummary, setDatasetSummary] = useState<DatasetSummary | null>(null);
  const [selectedChart, setSelectedChart] = useState<ChartType | null>(null);
  const [csvLoading, setCsvLoading] = useState(false);

  // Image detection state
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [detectionResult, setDetectionResult] = useState<DetectedChartResult | null>(null);
  const [imageLoading, setImageLoading] = useState(false);

  // CSV handlers
  const handleCsvFileSelect = async (file: File | null) => {
    setCsvFile(file);
    setDatasetSummary(null);
    setSelectedChart(null);

    if (file) {
      setCsvLoading(true);
      try {
        const summary = await analyzeCSV(file);
        setDatasetSummary(summary);
      } catch (error) {
        console.error('CSV analysis failed:', error);
        alert('Failed to analyze CSV. Please check the file format.');
      } finally {
        setCsvLoading(false);
      }
    }
  };

  const handleSelectChart = (type: ChartType) => {
    setSelectedChart(type);
  };

  // Image handlers
  const handleImageFileSelect = async (file: File | null) => {
    setImageFile(file);
    setDetectionResult(null);

    if (file) {
      setImageLoading(true);
      try {
        const result = await classifyChartImage(file);
        setDetectionResult(result);
      } catch (error) {
        console.error('Image classification failed:', error);
        alert('Failed to classify image. Please try again.');
      } finally {
        setImageLoading(false);
      }
    }
  };

  const getCodeSnippets = () => {
    if (!selectedChart || !csvFile) return { r: '', python: '' };
    return generateCode(selectedChart, csvFile.name);
  };

  const codeSnippets = getCodeSnippets();

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10 fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="gradient-text">Chart Type Advisor</span>
          </h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Detect chart types from images or analyze CSV datasets for visualization recommendations
          </p>
        </header>

        {/* Two-column layout for uploads */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Image Upload Section */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-2xl">🖼️</span>
              Upload Chart Image
            </h2>
            <ImageUploader onFileSelect={handleImageFileSelect} file={imageFile} />

            {/* Image Loading State */}
            {imageLoading && (
              <div className="mt-4 text-center py-6 card">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <p className="mt-2 text-gray-600 text-sm">Detecting chart type...</p>
              </div>
            )}

            {/* Image Detection Result */}
            {detectionResult && !imageLoading && (
              <div className="mt-4">
                <ImageDetectionResult result={detectionResult} />
              </div>
            )}
          </div>

          {/* CSV Upload Section */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              Upload CSV Dataset
            </h2>
            <CSVUploader onFileSelect={handleCsvFileSelect} file={csvFile} />

            {/* CSV Loading State */}
            {csvLoading && (
              <div className="mt-4 text-center py-6 card">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                <p className="mt-2 text-gray-600 text-sm">Analyzing dataset...</p>
              </div>
            )}
          </div>
        </div>

        {/* CSV Results Section */}
        {datasetSummary && !csvLoading && (
          <div className="space-y-6">
            {/* Dataset Summary */}
            <DatasetSummaryPanel summary={datasetSummary} />

            {/* Chart Options */}
            <ChartOptionsGrid
              onSelectChart={handleSelectChart}
              selectedChart={selectedChart}
            />

            {/* Chart Preview */}
            {selectedChart && (
              <>
                <ChartPreview chartType={selectedChart} />

                {/* Code Viewer */}
                <CodeViewer
                  rCode={codeSnippets.r}
                  pythonCode={codeSnippets.python}
                  chartName={selectedChart}
                />
              </>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-xs">
          <p>
            Inspired by{' '}
            <a href="https://r-graph-gallery.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700">
              R Graph Gallery
            </a>
            {' '}and{' '}
            <a href="https://data-to-viz.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700">
              Data to Viz
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
