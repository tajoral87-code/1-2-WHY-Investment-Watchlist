import { useNavigate } from 'react-router-dom'

import StockForm from '../components/StockForm'
import { createStock } from '../lib/stockService'

export default function StockCreatePage() {
  const navigate = useNavigate()

  async function handleSubmit(values) {
    const stock = await createStock(values)
    navigate(`/stocks/${stock.id}`, { replace: true })
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <h1>관심 종목 등록</h1>
          <p>기업의 투자 근거와 목표 매수 가격을 기록하세요.</p>
        </div>
      </div>

      <StockForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/stocks')}
        submitLabel="종목 등록"
      />
    </section>
  )
}
