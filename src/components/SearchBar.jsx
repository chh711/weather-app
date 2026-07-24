import { useState, useRef, useEffect } from 'react'
import './SearchBar.css'

function SearchBar({ onSearch, onLocate, loading }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  // 页面加载后自动聚焦输入框
  useEffect(() => {
    inputRef.current.focus()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim() === '') return
    onSearch(value.trim())
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="输入城市名称（如：北京、Tokyo、London）"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={loading}
        />
      </div>
      <button type="submit" className="search-btn" disabled={loading}>
        {loading ? '搜索中...' : '搜索'}
      </button>
      <button type="button" className="locate-btn" onClick={onLocate} disabled={loading} title="定位当前城市">
        📍
      </button>
    </form>
  )
}

export default SearchBar
