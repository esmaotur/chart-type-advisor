# Chart Type Advisor

AI-powered chart type detection and intelligent visualization recommendations for your data.

## 🎯 Overview

**Chart Type Advisor** is a frontend-only web application that helps you:
- 📊 Detect chart types from uploaded graph images using NotebookLM placeholder
- 📈 Analyze CSV datasets to understand column types and structure
- 💡 Get intelligent chart recommendations based on your data
- 💻 Generate ready-to-use R and Python code examples

## ✨ Features

- **AI Chart Detection**: Upload a graph image and get instant chart type identification
- **Dataset Analysis**: Automatic column type detection (numeric, categorical, datetime, boolean)
- **Smart Recommendations**: Get ranked chart suggestions with suitability scores
- **Code Generation**: R (ggplot2) and Python (seaborn/matplotlib) templates
- **Premium UI**: Modern glassmorphism design with smooth animations
- **Drag & Drop**: Easy file uploads with visual feedback

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

1. Clone or navigate to the project directory:
```bash
cd chart-type-advisor
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

1. **Upload a Graph Image**: Drag and drop or click to select an image of a chart (boxplot, violin, heatmap, etc.)

2. **Upload a CSV Dataset**: Upload your dataset file (example: `public/example-data/titanic.csv`)

3. **Click "Analyze"**: The app will:
   - Detect the chart type from the image
   - Analyze your dataset structure
   - Recommend suitable chart types
   - Generate code examples

4. **Select a Chart**: Click on any recommended chart to view its R and Python code

5. **Copy Code**: Use the copy button to get the code snippet for your preferred language

## 🎨 Supported Chart Types

The application supports 10 chart types:

1. **Histogram** - Distribution of numeric values
2. **Density Plot** - Smooth probability distribution
3. **Bar Plot** - Categorical comparisons
4. **Box Plot** - Distribution by category with quartiles
5. **Violin Plot** - Density + box plot combination
6. **Ridgeline Plot** - Multiple density distributions
7. **Scatter Plot** - Two-variable relationships
8. **Line Plot** - Trends over time/sequence
9. **Heatmap** - Data matrix visualization
10. **Correlation Matrix** - Variable relationships

## 🏗️ Project Structure

```
chart-type-advisor/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles & design system
├── components/
│   ├── FileUploader.tsx      # File upload with drag & drop
│   ├── AnalyzeButton.tsx     # Analysis trigger button
│   ├── DetectedChartDisplay.tsx  # Chart detection results
│   ├── DatasetSummaryPanel.tsx   # Dataset overview
│   ├── RecommendedCharts.tsx     # Chart recommendations grid
│   └── CodeViewer.tsx        # R/Python code display
├── lib/
│   ├── notebookLM.ts         # AI placeholder for chart detection
│   ├── csvAnalyzer.ts        # CSV parsing & column analysis
│   ├── chartRecommender.ts   # Chart recommendation logic
│   └── codeTemplates.ts      # R/Python code generation
├── types/
│   └── index.ts              # TypeScript type definitions
└── public/
    └── example-data/
        └── titanic.csv       # Sample dataset
```

## 🔧 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **CSV Parsing**: PapaParse
- **Fonts**: Inter (UI), JetBrains Mono (code)

## 📊 Example Datasets

The `public/example-data/` folder contains sample datasets:
- `titanic.csv` - Classic Titanic passenger data

## 🎓 Code Templates

Code templates are inspired by:
- [R Graph Gallery](https://r-graph-gallery.com)
- [Data to Viz](https://data-to-viz.com)
- [esquisse](https://github.com/dreamRs/esquisse)

## 🤖 NotebookLM Placeholder

The chart detection uses a placeholder function that simulates AI analysis. In production, this would integrate with an actual AI service like NotebookLM or similar image classification API.

## 📝 Notes

- This is a **frontend-only** application - no backend required
- Code examples are templates and need to be customized for your specific data
- R code requires: `ggplot2`, `readr`, `dplyr`, `ggridges`, `corrplot`
- Python code requires: `pandas`, `matplotlib`, `seaborn`, `joypy`

## 🚀 Building for Production

```bash
npm run build
npm start
```

## 📄 License

This project is for educational and demonstration purposes.

## 🙏 Acknowledgments

- R Graph Gallery for visualization inspiration
- Data to Viz for chart selection guidance
- esquisse for R code generation patterns
