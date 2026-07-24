import './WeatherCard.css'

function WeatherCard({ city, current, info }) {
  return (
    <div className="weather-card">
      <div className="wc-header">
        <h2>
          {city.name}
          {city.country && <span className="wc-country"> ({city.country})</span>}
        </h2>
        <div className="wc-icon">{info.emoji}</div>
      </div>

      <div className="wc-main">
        <div className="wc-temp">
          <span className="wc-temp-value">{current.temp}</span>
          <span className="wc-temp-unit">°C</span>
        </div>
        <div className="wc-desc">{info.desc}</div>
      </div>

      <div className="wc-details">
        <div className="wc-detail">
          <span className="wc-label">💧 湿度</span>
          <span className="wc-value">{current.humidity}%</span>
        </div>
        <div className="wc-detail">
          <span className="wc-label">🌬 风速</span>
          <span className="wc-value">{current.windSpeed} km/h</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
