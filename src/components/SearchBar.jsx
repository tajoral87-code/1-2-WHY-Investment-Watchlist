export default function SearchBar({
  value,
  onChange,
  placeholder = '기업명 또는 종목 코드 검색'
}) {
  return (
    <div className="search-bar">
      <input
        type="search"
        aria-label="관심 종목 검색"
        value={value}
        onChange={event => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}