import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function LineChart({ data, options = {} }) {
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: '#9ca3af',
        },
      },
    },
    scales: {
      y: {
        grid: {
          color: '#334155',
        },
        ticks: {
          color: '#9ca3af',
        },
      },
      x: {
        grid: {
          color: '#334155',
        },
        ticks: {
          color: '#9ca3af',
        },
      },
    },
  };

  return <Line data={data} options={{ ...defaultOptions, ...options }} />;
}
