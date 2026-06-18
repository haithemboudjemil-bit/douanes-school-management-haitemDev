"use client"

import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js"

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export function MeasurementStats() {
  // Sample data - in a real app, this would come from your database
  const data = {
    labels: ["38", "39", "40", "41", "42", "43", "44"],
    datasets: [
      {
        label: "مقاسات الأحذية",
        data: [5, 12, 18, 23, 29, 15, 8],
        backgroundColor: "rgba(24, 144, 255, 0.6)",
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: false,
      },
    },
  }

  return <Bar data={data} options={options} />
}
