import { Link } from 'react-router-dom'

export default function StockCard({ stock }) {
  return (
    <article className="stock-card">
      <div className="stock-card-header">
        <div>
          <h3>{stock.name}</h3>
          <span>{stock.ticker} · {stock.market}</span>
        </div>

        <span className="status-badge">
          {stock.status}
        </span>
      </div>

      <p>산업: {stock.sector}</p>

      <p className="stock-thesis">
        {stock.thesis}
      </p>

      <p>
        목표 매수가: {
          stock.target_price == null
            ? '미설정'
            : `${Number(stock.target_price).toLocaleString()} ${stock.currency}`
        }
      </p>

      <Link
        className="detail-link"
        to={`/stocks/${stock.id}`}
      >
        상세 보기 →
      </Link>
    </article>
  )
}