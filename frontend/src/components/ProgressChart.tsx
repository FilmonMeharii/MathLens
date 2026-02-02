import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export default function ProgressChart({data}:{data:number[]}){
  const chartData = {
    labels: data.map((_,i)=>`S${i+1}`),
    datasets: [{ label: 'Skill score', data, borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.2)' }]
  }
  return <div className="card"><h3 className="text-sm font-medium">Progress</h3><Line data={chartData} /></div>
}
