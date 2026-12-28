import { memo } from 'react'
import StockCard from './StockCard'
import EmptyState from './EmptyState'

function StockList({ stocks, onCreate }) {
  if (stocks.length === 0) {
    return (
      <EmptyState
        message="표시할 관심 종목이 없습니다."
        actionLabel="종목 등록"
        onAction={onCreate}
      />
    )
  }

  return (
    <div className="stock-grid">
      {stocks.map(stock => (
        <StockCard
          key={stock.id}
          stock={stock}
        />
      ))}
    </div>
  )
}

export default memo(StockList)