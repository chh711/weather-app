import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { getDayLabel } from '../api'
import './ForecastChart.css'

function ForecastChart({ daily }) {
  const chartData = daily.map(d => ({
    day: getDayLabel(d.date),
    最高温: d.maxTemp,
    最低温: d.minTemp
  }))

  return (
    <div className="forecast-chart-wrap">
      <h3>📈 7天温度趋势</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
          <XAxis dataKey="day" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} unit="°" />
          <Tooltip formatter={(value) => [`${value}°C`]} />
          <Legend />
          <Line
            type="monotone"
            dataKey="最高温"
            stroke="#e74c3c"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
          <Line
            type="monotone"
            dataKey="最低温"
            stroke="#3498db"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ForecastChart
