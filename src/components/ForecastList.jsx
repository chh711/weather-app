import { getDayLabel, getWeatherInfo } from '../api'
import './ForecastList.css'

function ForecastList({ daily }) {
  return (
    <div className="forecast-list-wrap">
      <h3>📅 7天预报</h3>
      <div className="forecast-list">
        {daily.map((d) => {
          const info = getWeatherInfo(d.weatherCode)
          return (
            <div key={d.date} className="forecast-day">
              <div className="fd-day">{getDayLabel(d.date)}</div>
              <div className="fd-icon">{info.emoji}</div>
              <div className="fd-temps">
                <span className="fd-high">{d.maxTemp}°</span>
                <span className="fd-low">{d.minTemp}°</span>
              </div>
              <div className="fd-desc">{info.desc}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ForecastList
