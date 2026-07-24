import './AirQuality.css'

function AirQuality({ data }) {
  if (!data) return null

  return (
    <div className="aqi-card">
      <h3 className="aqi-title">空气质量</h3>

      <div className="aqi-main" style={{ borderColor: data.level.color }}>
        <div className="aqi-badge" style={{ background: data.level.bg, color: data.level.color }}>
          {data.level.label}
        </div>
        <div className="aqi-index">
          <span className="aqi-index-label">AQI 指数</span>
          <span className="aqi-index-value" style={{ color: data.level.color }}>{data.aqi}</span>
        </div>
      </div>

      <div className="aqi-details">
        <div className="aqi-item">
          <span className="aqi-item-label">PM2.5</span>
          <span className="aqi-item-value">{data.pm25 != null ? data.pm25.toFixed(1) : '--'} <small>μg/m³</small></span>
        </div>
        <div className="aqi-item">
          <span className="aqi-item-label">PM10</span>
          <span className="aqi-item-value">{data.pm10 != null ? data.pm10.toFixed(1) : '--'} <small>μg/m³</small></span>
        </div>
        <div className="aqi-item">
          <span className="aqi-item-label">NO₂</span>
          <span className="aqi-item-value">{data.no2 != null ? data.no2.toFixed(1) : '--'} <small>μg/m³</small></span>
        </div>
        <div className="aqi-item">
          <span className="aqi-item-label">O₃</span>
          <span className="aqi-item-value">{data.o3 != null ? data.o3.toFixed(1) : '--'} <small>μg/m³</small></span>
        </div>
      </div>
    </div>
  )
}

export default AirQuality
