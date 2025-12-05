// Simplified Code Templates for CSV-only version

import { ChartType } from '@/types';

interface CodeTemplate {
  r: string;
  python: string;
}

/**
 * Generate code snippets for a specific chart type
 */
export function generateCode(chartType: ChartType, datasetFileName: string): CodeTemplate {
  const templates: Record<ChartType, (file: string) => CodeTemplate> = {
    bar: generateBarCode,
    histogram: generateHistogramCode,
    boxplot: generateBoxplotCode,
    violin: generateViolinCode,
    scatter: generateScatterCode,
    line: generateLineCode,
    density: generateDensityCode,
    ridgeline: generateRidgelineCode,
    correlation: generateCorrelationCode,
    area: generateAreaCode
  };

  return templates[chartType](datasetFileName);
}

function generateBarCode(file: string): CodeTemplate {
  return {
    r: `# Bar Plot with ggplot2
library(ggplot2)
library(readr)
library(dplyr)

# Load data
data <- read_csv("${file}")

# Create bar plot (example with first categorical column)
ggplot(data, aes(x = names(data)[1])) +
  geom_bar(fill = "#a5b4fc", alpha = 0.9) +
  labs(title = "Bar Plot", x = "Category", y = "Count") +
  theme_minimal()

ggsave("barplot.png", width = 10, height = 6, dpi = 300)`,

    python: `# Bar Plot with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")

# Create bar plot
plt.figure(figsize=(10, 6))
sns.countplot(data=data, x=data.columns[0], color="#a5b4fc")
plt.title("Bar Plot", fontsize=16)
plt.xticks(rotation=45)
plt.tight_layout()

plt.savefig("barplot.png", dpi=300)
plt.show()`
  };
}

function generateHistogramCode(file: string): CodeTemplate {
  return {
    r: `# Histogram with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create histogram (first numeric column)
ggplot(data, aes(x = data[[1]])) +
  geom_histogram(bins = 30, fill = "#818cf8", alpha = 0.9) +
  labs(title = "Histogram", x = "Value", y = "Frequency") +
  theme_minimal()

ggsave("histogram.png", width = 10, height = 6, dpi = 300)`,

    python: `# Histogram with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")

# Create histogram
plt.figure(figsize=(10, 6))
sns.histplot(data=data.iloc[:, 0], bins=30, color="#818cf8")
plt.title("Histogram", fontsize=16)
plt.tight_layout()

plt.savefig("histogram.png", dpi=300)
plt.show()`
  };
}

function generateBoxplotCode(file: string): CodeTemplate {
  return {
    r: `# Box Plot with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create box plot
ggplot(data, aes(y = data[[1]])) +
  geom_boxplot(fill = "#c4b5fd", alpha = 0.8) +
  labs(title = "Box Plot", y = "Value") +
  theme_minimal()

ggsave("boxplot.png", width = 10, height = 6, dpi = 300)`,

    python: `# Box Plot with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")

# Create box plot
plt.figure(figsize=(10, 6))
sns.boxplot(y=data.iloc[:, 0], color="#c4b5fd")
plt.title("Box Plot", fontsize=16)
plt.tight_layout()

plt.savefig("boxplot.png", dpi=300)
plt.show()`
  };
}

function generateViolinCode(file: string): CodeTemplate {
  return {
    r: `# Violin Plot with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create violin plot
ggplot(data, aes(x = "", y = data[[1]])) +
  geom_violin(fill = "#a78bfa", alpha = 0.8) +
  labs(title = "Violin Plot", y = "Value") +
  theme_minimal()

ggsave("violin.png", width = 10, height = 6, dpi = 300)`,

    python: `# Violin Plot with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")

# Create violin plot
plt.figure(figsize=(10, 6))
sns.violinplot(y=data.iloc[:, 0], color="#a78bfa")
plt.title("Violin Plot", fontsize=16)
plt.tight_layout()

plt.savefig("violin.png", dpi=300)
plt.show()`
  };
}

function generateScatterCode(file: string): CodeTemplate {
  return {
    r: `# Scatter Plot with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create scatter plot (first two numeric columns)
ggplot(data, aes(x = data[[1]], y = data[[2]])) +
  geom_point(color = "#818cf8", alpha = 0.6) +
  labs(title = "Scatter Plot", x = "X", y = "Y") +
  theme_minimal()

ggsave("scatter.png", width = 10, height = 6, dpi = 300)`,

    python: `# Scatter Plot with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")

# Create scatter plot
plt.figure(figsize=(10, 6))
plt.scatter(data.iloc[:, 0], data.iloc[:, 1], color="#818cf8", alpha=0.6)
plt.title("Scatter Plot", fontsize=16)
plt.tight_layout()

plt.savefig("scatter.png", dpi=300)
plt.show()`
  };
}

function generateLineCode(file: string): CodeTemplate {
  return {
    r: `# Line Plot with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create line plot
ggplot(data, aes(x = seq_len(nrow(data)), y = data[[1]])) +
  geom_line(color = "#6366f1", size = 1.2) +
  geom_point(color = "#a5b4fc") +
  labs(title = "Line Plot", x = "Index", y = "Value") +
  theme_minimal()

ggsave("lineplot.png", width = 10, height = 6, dpi = 300)`,

    python: `# Line Plot with matplotlib
import pandas as pd
import matplotlib.pyplot as plt

# Load data
data = pd.read_csv("${file}")

# Create line plot
plt.figure(figsize=(10, 6))
plt.plot(data.iloc[:, 0], color="#6366f1", linewidth=2, marker='o')
plt.title("Line Plot", fontsize=16)
plt.tight_layout()

plt.savefig("lineplot.png", dpi=300)
plt.show()`
  };
}

function generateDensityCode(file: string): CodeTemplate {
  return {
    r: `# Density Plot with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create density plot
ggplot(data, aes(x = data[[1]])) +
  geom_density(fill = "#c4b5fd", alpha = 0.7) +
  labs(title = "Density Plot", x = "Value", y = "Density") +
  theme_minimal()

ggsave("density.png", width = 10, height = 6, dpi = 300)`,

    python: `# Density Plot with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")

# Create density plot
plt.figure(figsize=(10, 6))
sns.kdeplot(data=data.iloc[:, 0], fill=True, color="#c4b5fd")
plt.title("Density Plot", fontsize=16)
plt.tight_layout()

plt.savefig("density.png", dpi=300)
plt.show()`
  };
}

function generateRidgelineCode(file: string): CodeTemplate {
  return {
    r: `# Ridgeline Plot with ggridges
library(ggplot2)
library(ggridges)
library(readr)

# Load data
data <- read_csv("${file}")

# Create ridgeline plot
ggplot(data, aes(x = data[[1]], y = data[[2]])) +
  geom_density_ridges(alpha = 0.8) +
  labs(title = "Ridgeline Plot") +
  theme_ridges()

ggsave("ridgeline.png", width = 10, height = 8, dpi = 300)`,

    python: `# Ridgeline Plot with joypy
import pandas as pd
import matplotlib.pyplot as plt
from joypy import joyplot

# Load data
data = pd.read_csv("${file}")

# Create ridgeline plot
fig, axes = joyplot(data, column=data.columns[0], figsize=(10, 8))
plt.title("Ridgeline Plot", fontsize=16)
plt.tight_layout()

plt.savefig("ridgeline.png", dpi=300)
plt.show()`
  };
}

function generateCorrelationCode(file: string): CodeTemplate {
  return {
    r: `# Correlation Matrix with corrplot
library(corrplot)
library(readr)

# Load data
data <- read_csv("${file}")
numeric_data <- data %>% select(where(is.numeric))

# Calculate and plot correlation
cor_matrix <- cor(numeric_data, use = "complete.obs")
png("correlation.png", width = 10, height = 10, units = "in", res = 300)
corrplot(cor_matrix, method = "color", type = "upper")
dev.off()`,

    python: `# Correlation Matrix with seaborn
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load data
data = pd.read_csv("${file}")
numeric_data = data.select_dtypes(include=['number'])

# Create correlation heatmap
plt.figure(figsize=(10, 8))
sns.heatmap(numeric_data.corr(), annot=True, cmap='RdBu_r', center=0)
plt.title("Correlation Matrix", fontsize=16)
plt.tight_layout()

plt.savefig("correlation.png", dpi=300)
plt.show()`
  };
}

function generateAreaCode(file: string): CodeTemplate {
  return {
    r: `# Area Plot with ggplot2
library(ggplot2)
library(readr)

# Load data
data <- read_csv("${file}")

# Create area plot
ggplot(data, aes(x = seq_len(nrow(data)), y = data[[1]])) +
  geom_area(fill = "#c4b5fd", alpha = 0.7) +
  geom_line(color = "#6366f1", size = 1) +
  labs(title = "Area Plot", x = "Index", y = "Value") +
  theme_minimal()

ggsave("areaplot.png", width = 10, height = 6, dpi = 300)`,

    python: `# Area Plot with matplotlib
import pandas as pd
import matplotlib.pyplot as plt

# Load data
data = pd.read_csv("${file}")

# Create area plot
plt.figure(figsize=(10, 6))
plt.fill_between(range(len(data)), data.iloc[:, 0], alpha=0.7, color="#c4b5fd")
plt.plot(data.iloc[:, 0], color="#6366f1", linewidth=2)
plt.title("Area Plot", fontsize=16)
plt.tight_layout()

plt.savefig("areaplot.png", dpi=300)
plt.show()`
  };
}
