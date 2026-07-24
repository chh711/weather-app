import { useState, useEffect, useRef } from 'react'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import AirQuality from '../components/AirQuality'
import ForecastChart from '../components/ForecastChart'
import ForecastList from '../components/ForecastList'
import { geocode, fetchWeather, fetchAirQuality, getWeatherInfo, reverseGeocode, ipGeocode, localizeGeoResult } from '../api'
import './Home.css'

function Home() {
  const [city, setCity] = useState(null)
  const [weather, setWeather] = useState(null)
  const [airQuality, setAirQuality] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // 搜索历史（从 localStorage 读取）
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('weather-history')
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })

  // 用 useRef 记录上一次搜索的城市，避免重复记录
  const lastSearched = useRef('')

  // 历史变化 → 自动保存到 localStorage
  useEffect(() => {
    localStorage.setItem('weather-history', JSON.stringify(history))
  }, [history])

  const handleRemoveHistory = (name) => {
    setHistory(prev => prev.filter(h => h !== name))
  }

  const handleSearch = async (cityName) => {
    setLoading(true)
    setError('')
    setCity(null)
    setWeather(null)
    setAirQuality(null)

    try {
      const geo = await geocode(cityName)
      const [data, aqi] = await Promise.all([
        fetchWeather(geo.lat, geo.lon),
        fetchAirQuality(geo.lat, geo.lon),
      ])
      setCity({ name: geo.name, country: geo.country })
      setWeather(data)
      setAirQuality(aqi)

      const name = geo.name
      if (name !== lastSearched.current) {
        lastSearched.current = name
        setHistory(prev => {
          const filtered = prev.filter(h => h !== name)
          return [name, ...filtered].slice(0, 5)
        })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLocate = () => {
    setLoading(true)
    setError('')
    setCity(null)
    setWeather(null)

    const fetchByCoords = async (lat, lon) => {
      try {
        const geo = await reverseGeocode(lat, lon)
        const localized = localizeGeoResult(geo)
        const [data, aqi] = await Promise.all([
          fetchWeather(lat, lon),
          fetchAirQuality(lat, lon),
        ])
        setCity({ name: localized.name || '📍 当前位置', country: localized.country })
        setWeather(data)
        setAirQuality(aqi)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    const fallbackToIP = async () => {
      try {
        const geo = await ipGeocode()
        const localized = localizeGeoResult(geo)
        const [data, aqi] = await Promise.all([
          fetchWeather(geo.lat, geo.lon),
          fetchAirQuality(geo.lat, geo.lon),
        ])
        setCity({ name: localized.name, country: localized.country })
        setWeather(data)
        setAirQuality(aqi)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (!navigator.geolocation) {
      fallbackToIP()
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude: lat, longitude: lon } = position.coords
        fetchByCoords(lat, lon)
      },
      () => fallbackToIP(),
      { enableHighAccuracy: false, timeout: 8000 }
    )
  }

  const weatherInfo = weather ? getWeatherInfo(weather.current.weatherCode) : null
  const dailyData = weather?.daily || []

  return (
    <div className="home">
      <header className="home-header">
        <h1>天气预报查询</h1>
        <p className="home-subtitle">输入城市名称，获取实时天气和 7 天预报</p>
      </header>

      <SearchBar onSearch={handleSearch} onLocate={handleLocate} loading={loading} />

      {history.length > 0 && (
        <div className="history-bar">
          <span className="history-label">🕐 最近搜索：</span>
          {history.map(name => (
            <span key={name} className="history-tag">
              <button
                className="history-tag-text"
                onClick={() => handleSearch(name)}
                disabled={loading}
              >
                {name}
              </button>
              <button
                className="history-tag-close"
                onClick={() => handleRemoveHistory(name)}
                title="移除"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {loading && <p className="status-msg">⏳ 正在查询天气...</p>}
      {error && <p className="status-msg error">❌ {error}</p>}

      {weather && (
        <>
          <WeatherCard city={city} current={weather.current} info={weatherInfo} />
          <AirQuality data={airQuality} />
          <ForecastChart daily={dailyData} />
          <ForecastList daily={dailyData} />
        </>
      )}

      {!weather && !loading && !error && (
        <p className="status-msg hint">👆 输入城市名开始查询</p>
      )}
    </div>
  )
}

export default Home
