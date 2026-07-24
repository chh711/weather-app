import './About.css'

function About() {
  return (
    <div className="about">
      <h2>关于这个应用</h2>

      <div className="about-card">
        <h3>技术栈</h3>
        <ul>
          <li><strong>React 18</strong> — 前端框架</li>
          <li><strong>React Router 6</strong> — 页面路由</li>
          <li><strong>Recharts</strong> — 7 天温度折线图</li>
          <li><strong>Vite</strong> — 构建工具</li>
        </ul>
      </div>

      <div className="about-card">
        <h3>API 数据源</h3>
        <ul>
          <li><strong>Open-Meteo</strong> — 免费天气 API（无需 Key）</li>
          <li><strong>Nominatim</strong> — 反向地理编码</li>
          <li><strong>ip-api.com</strong> — IP 定位备用</li>
        </ul>
      </div>

      <div className="about-card">
        <h3>功能清单</h3>
        <ul>
          <li>搜索全球城市天气</li>
          <li>浏览器 GPS 定位 + IP 定位备用</li>
          <li>当前天气（温度、湿度、风速）</li>
          <li>7 天预报折线图 + 卡片列表</li>
          <li>搜索历史记录</li>
          <li>localStorage 数据持久化</li>
        </ul>
      </div>
    </div>
  )
}

export default About
