/** WMO 天气代码 → 中文描述 + Emoji */
const WEATHER_MAP = {
  0:  { desc: '晴天', emoji: '☀️' },
  1:  { desc: '大部晴', emoji: '🌤' },
  2:  { desc: '多云', emoji: '⛅' },
  3:  { desc: '阴天', emoji: '☁️' },
  45: { desc: '雾', emoji: '🌫' },
  48: { desc: '雾凇', emoji: '🌫' },
  51: { desc: '小毛毛雨', emoji: '🌦' },
  53: { desc: '中毛毛雨', emoji: '🌦' },
  55: { desc: '大毛毛雨', emoji: '🌧' },
  56: { desc: '冻毛毛雨', emoji: '🌧' },
  57: { desc: '冻毛毛雨', emoji: '🌧' },
  61: { desc: '小雨', emoji: '🌦' },
  63: { desc: '中雨', emoji: '🌧' },
  65: { desc: '大雨', emoji: '🌧' },
  66: { desc: '冻雨', emoji: '🌧' },
  67: { desc: '冻雨', emoji: '🌧' },
  71: { desc: '小雪', emoji: '🌨' },
  73: { desc: '中雪', emoji: '🌨' },
  75: { desc: '大雪', emoji: '❄️' },
  77: { desc: '雪粒', emoji: '❄️' },
  80: { desc: '阵雨', emoji: '🌦' },
  81: { desc: '中阵雨', emoji: '🌧' },
  82: { desc: '大阵雨', emoji: '🌧' },
  85: { desc: '小阵雪', emoji: '🌨' },
  86: { desc: '大阵雪', emoji: '🌨' },
  95: { desc: '雷暴', emoji: '⛈' },
  96: { desc: '冰雹雷暴', emoji: '⛈' },
  99: { desc: '大冰雹雷暴', emoji: '⛈' }
}

import { CHINA_CITIES } from './data/china-cities.js'

// 常用国际城市（中日韩等有中文名冲突的城市）
const WORLD_CITIES = [
  { name: '东京',    country: '日本', lat: 35.68, lon: 139.76 },
  { name: '大阪',    country: '日本', lat: 34.69, lon: 135.50 },
  { name: '京都',    country: '日本', lat: 35.02, lon: 135.77 },
  { name: '首尔',    country: '韩国', lat: 37.57, lon: 126.98 },
  { name: '釜山',    country: '韩国', lat: 35.18, lon: 129.08 },
  { name: '曼谷',    country: '泰国', lat: 13.75, lon: 100.50 },
  { name: '新加坡',  country: '新加坡', lat: 1.35, lon: 103.82 },
  { name: '纽约',    country: '美国', lat: 40.71, lon: -74.01 },
  { name: '洛杉矶',  country: '美国', lat: 34.05, lon: -118.24 },
  { name: '伦敦',    country: '英国', lat: 51.51, lon: -0.13 },
  { name: '巴黎',    country: '法国', lat: 48.86, lon: 2.35 },
  { name: '悉尼',    country: '澳大利亚', lat: -33.87, lon: 151.21 },
  { name: '莫斯科',  country: '俄罗斯', lat: 55.75, lon: 37.62 },
  { name: '柏林',    country: '德国', lat: 52.52, lon: 13.41 },
  { name: '罗马',    country: '意大利', lat: 41.90, lon: 12.50 },
  { name: '迪拜',    country: '阿联酋', lat: 25.20, lon: 55.27 },
  { name: '马尼拉',  country: '菲律宾', lat: 14.60, lon: 120.98 },
  { name: '雅加达',  country: '印尼', lat: -6.21, lon: 106.85 },
  { name: '河内',    country: '越南', lat: 21.03, lon: 105.85 },
  { name: '胡志明市',country: '越南', lat: 10.82, lon: 106.63 },
  { name: '仰光',    country: '缅甸', lat: 16.84, lon: 96.17 },
]

/** 根据天气代码获取描述和图标 */
export function getWeatherInfo(code) {
  return WEATHER_MAP[code] || { desc: '未知', emoji: '🌈' }
}

/** 第一步：城市名 → 经纬度（本地数据库优先 → API 兜底） */
export async function geocode(cityName) {
  // ① 本地中国城市数据库查找（覆盖 300+ 城市，返回省份名）
  const local = CHINA_CITIES.find(c => c.name === cityName)
  if (local) {
    return { name: local.name, country: local.region, lat: local.lat, lon: local.lon }
  }

  // ② 国际常用城市查找（避免被 Open-Meteo 误匹配到中国同名地）
  const world = WORLD_CITIES.find(c => c.name === cityName)
  if (world) {
    return { name: world.name, country: world.country, lat: world.lat, lon: world.lon }
  }

  // ③ 本地找不到 → 调 Open-Meteo API（支持其余国外城市）
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=zh`
  const res = await fetch(url)
  if (!res.ok) throw new Error('地理编码请求失败')
  const data = await res.json()
  if (!data.results || data.results.length === 0) {
    throw new Error(`未找到城市"${cityName}"`)
  }
  const r = data.results[0]
  return { name: r.name, country: r.country || '', lat: r.latitude, lon: r.longitude }
}

// 常见国家名英文 → 中文
const COUNTRY_CN = {
  'China': '中国',
  'People\'s Republic of China': '中国',
  'Japan': '日本',
  'South Korea': '韩国',
  'Korea, Republic of': '韩国',
  'United States': '美国',
  'United States of America': '美国',
  'United Kingdom': '英国',
  'France': '法国',
  'Germany': '德国',
  'Italy': '意大利',
  'Russia': '俄罗斯',
  'Russian Federation': '俄罗斯',
  'Australia': '澳大利亚',
  'Canada': '加拿大',
  'Thailand': '泰国',
  'Vietnam': '越南',
  'Philippines': '菲律宾',
  'Indonesia': '印尼',
  'Myanmar': '缅甸',
  'Singapore': '新加坡',
  'Malaysia': '马来西亚',
  'India': '印度',
  'Brazil': '巴西',
  'United Arab Emirates': '阿联酋',
}

/** 定位结果本地化：将英文城市名/国家名转为中文 */
export function localizeGeoResult(geo) {
  // 通过经纬度匹配最近的中国城市（≤0.5°约50km内视为同一城市）
  let best = null
  let bestDist = Infinity
  for (const c of CHINA_CITIES) {
    const dLat = c.lat - geo.lat
    const dLon = c.lon - geo.lon
    const dist = Math.sqrt(dLat * dLat + dLon * dLon)
    if (dist < bestDist) {
      bestDist = dist
      best = c
    }
  }
  if (best && bestDist < 0.5) {
    return { name: best.name, country: best.region, lat: geo.lat, lon: geo.lon }
  }

  // 不在中国 → 翻译国家名
  const countryCN = COUNTRY_CN[geo.country] || geo.country || ''
  return { ...geo, country: countryCN }
}

/** 第二步：经纬度 → 天气数据 */
export async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
  const res = await fetch(url)
  if (!res.ok) throw new Error('天气数据请求失败')
  const data = await res.json()

  return {
    current: {
      temp: data.current.temperature_2m,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code
    },
    daily: data.daily.time.map((date, i) => ({
      date,
      maxTemp: data.daily.temperature_2m_max[i],
      minTemp: data.daily.temperature_2m_min[i],
      weatherCode: data.daily.weather_code[i]
    }))
  }
}

/** 星期缩写 */
export function getDayLabel(dateStr) {
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const d = new Date(dateStr)
  return weekdays[d.getDay()]
}

/** 反向地理编码：经纬度 → 城市名 */
export async function reverseGeocode(lat, lon) {
  // 优先用 Nominatim，超时 3 秒则降级
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=zh`
    const res = await fetch(url, { signal: controller.signal })
    clearTimeout(timeout)
    if (!res.ok) throw new Error()
    const data = await res.json()
    const addr = data.address || {}
    const name = addr.city || addr.town || addr.village || addr.county || addr.state || ''
    if (name) return { name, country: addr.country || '', lat, lon }
    throw new Error()
  } catch {
    // Nominatim 不可用 → 返回空名称，由调用方决定显示
    return { name: '', country: '', lat, lon }
  }
}

/** IP 定位（备用方案，无需权限） */
export async function ipGeocode() {
  const res = await fetch('http://ip-api.com/json/')
  if (!res.ok) throw new Error('IP定位失败，请手动输入城市名')
  const data = await res.json()
  if (data.status !== 'success' || !data.city) {
    throw new Error('无法通过IP确定位置，请手动输入城市名')
  }
  return {
    name: data.city,
    country: data.country || '',
    lat: data.lat,
    lon: data.lon
  }
}

/** AQI 等级描述 */
const AQI_LEVELS = [
  { max: 20,  label: '优', color: '#4caf50', bg: 'rgba(76,175,80,0.15)' },
  { max: 40,  label: '良', color: '#8bc34a', bg: 'rgba(139,195,74,0.15)' },
  { max: 60,  label: '轻度污染', color: '#ff9800', bg: 'rgba(255,152,0,0.15)' },
  { max: 100, label: '中度污染', color: '#f44336', bg: 'rgba(244,67,54,0.15)' },
  { max: Infinity, label: '重度污染', color: '#9c27b0', bg: 'rgba(156,39,176,0.15)' },
]

function getAQILevel(value) {
  if (value == null) return { label: '未知', color: '#999', bg: 'rgba(153,153,153,0.15)' }
  for (const level of AQI_LEVELS) {
    if (value <= level.max) return level
  }
  return AQI_LEVELS[AQI_LEVELS.length - 1]
}

/** 获取空气质量数据（Open-Meteo Air Quality API） */
export async function fetchAirQuality(lat, lon) {
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi,pm2_5,pm10,nitrogen_dioxide,ozone`
  const res = await fetch(url)
  if (!res.ok) return null
  const data = await res.json()
  if (!data.current) return null

  const aqi = data.current.european_aqi
  return {
    aqi,
    level: getAQILevel(aqi),
    pm25: data.current.pm2_5,
    pm10: data.current.pm10,
    no2: data.current.nitrogen_dioxide,
    o3: data.current.ozone,
  }
}
