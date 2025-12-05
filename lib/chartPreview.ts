// Simulated Chart Preview Generator
// Creates simple placeholder visualizations using Canvas

import { ChartType } from '@/types';

export function generateChartPreview(type: ChartType, canvasId: string): void {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 400;
    canvas.height = 300;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set common styles
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw based on chart type
    switch (type) {
        case 'bar':
            drawBarChart(ctx);
            break;
        case 'histogram':
            drawHistogram(ctx);
            break;
        case 'boxplot':
            drawBoxPlot(ctx);
            break;
        case 'violin':
            drawViolinPlot(ctx);
            break;
        case 'scatter':
            drawScatterPlot(ctx);
            break;
        case 'line':
            drawLinePlot(ctx);
            break;
        case 'density':
            drawDensityPlot(ctx);
            break;
        case 'ridgeline':
            drawRidgelinePlot(ctx);
            break;
        case 'correlation':
            drawCorrelationHeatmap(ctx);
            break;
        case 'area':
            drawAreaPlot(ctx);
            break;
    }
}

function drawBarChart(ctx: CanvasRenderingContext2D) {
    const bars = [120, 180, 90, 150, 200];
    const barWidth = 60;
    const spacing = 20;

    ctx.fillStyle = '#a5b4fc';
    bars.forEach((height, i) => {
        const x = 40 + i * (barWidth + spacing);
        const y = 250 - height;
        ctx.fillRect(x, y, barWidth, height);
    });
}

function drawHistogram(ctx: CanvasRenderingContext2D) {
    const bins = [80, 140, 190, 160, 110, 70];
    const barWidth = 55;

    ctx.fillStyle = '#818cf8';
    bins.forEach((height, i) => {
        const x = 30 + i * barWidth;
        const y = 250 - height;
        ctx.fillRect(x, y, barWidth - 5, height);
    });
}

function drawBoxPlot(ctx: CanvasRenderingContext2D) {
    const boxes = [
        { x: 80, q1: 100, median: 150, q3: 200 },
        { x: 180, q1: 80, median: 140, q3: 180 },
        { x: 280, q1: 120, median: 170, q3: 210 }
    ];

    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#c4b5fd';

    boxes.forEach(box => {
        // Box
        ctx.fillRect(box.x - 20, 250 - box.q3, 40, box.q3 - box.q1);
        ctx.strokeRect(box.x - 20, 250 - box.q3, 40, box.q3 - box.q1);

        // Median line
        ctx.beginPath();
        ctx.moveTo(box.x - 20, 250 - box.median);
        ctx.lineTo(box.x + 20, 250 - box.median);
        ctx.stroke();
    });
}

function drawViolinPlot(ctx: CanvasRenderingContext2D) {
    const violins = [100, 200, 300];

    ctx.fillStyle = '#a78bfa';
    violins.forEach(x => {
        ctx.beginPath();
        ctx.ellipse(x, 150, 25, 80, 0, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawScatterPlot(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#818cf8';

    for (let i = 0; i < 50; i++) {
        const x = 50 + Math.random() * 300;
        const y = 50 + Math.random() * 200;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawLinePlot(ctx: CanvasRenderingContext2D) {
    const points = [180, 120, 160, 90, 140, 100, 170];

    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.beginPath();

    points.forEach((y, i) => {
        const x = 50 + i * 50;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();

    // Points
    ctx.fillStyle = '#a5b4fc';
    points.forEach((y, i) => {
        const x = 50 + i * 50;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawDensityPlot(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#c4b5fd';
    ctx.beginPath();
    ctx.moveTo(50, 250);

    for (let x = 50; x <= 350; x += 5) {
        const y = 150 + Math.sin((x - 50) / 30) * 60 - ((x - 200) ** 2) / 500;
        ctx.lineTo(x, y);
    }

    ctx.lineTo(350, 250);
    ctx.closePath();
    ctx.fill();
}

function drawRidgelinePlot(ctx: CanvasRenderingContext2D) {
    const curves = [80, 130, 180, 230];

    ctx.fillStyle = '#a5b4fc';
    curves.forEach(baseY => {
        ctx.beginPath();
        ctx.moveTo(50, baseY);

        for (let x = 50; x <= 350; x += 10) {
            const y = baseY - Math.abs(Math.sin((x - 200) / 40)) * 30;
            ctx.lineTo(x, y);
        }

        ctx.lineTo(350, baseY);
        ctx.closePath();
        ctx.fill();
    });
}

function drawCorrelationHeatmap(ctx: CanvasRenderingContext2D) {
    const size = 60;
    const colors = ['#dbeafe', '#93c5fd', '#3b82f6', '#1e40af'];

    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillRect(50 + i * size, 50 + j * size, size - 2, size - 2);
        }
    }
}

function drawAreaPlot(ctx: CanvasRenderingContext2D) {
    const points = [200, 150, 180, 120, 160, 140, 190];

    ctx.fillStyle = '#c4b5fd';
    ctx.beginPath();
    ctx.moveTo(50, 250);

    points.forEach((y, i) => {
        const x = 50 + i * 50;
        ctx.lineTo(x, y);
    });

    ctx.lineTo(350, 250);
    ctx.closePath();
    ctx.fill();

    // Line on top
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    points.forEach((y, i) => {
        const x = 50 + i * 50;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
}
