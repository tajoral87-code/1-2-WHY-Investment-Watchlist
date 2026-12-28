import { useParams, useNavigate } from 'react-router-dom'

import useStockDetail from '../hooks/useStockDetail'
import { updateStock } from '../lib/stockService'

import StockForm from '../components/StockForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

export default function StockEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { stock, loading, error, refetch } =
    useStockDetail(id)

  async function handleSubmit(values) {
    await updateStock(id, values)
    navigate(`/stocks/${id}`, { replace: true })
  }

  if (loading) return <Loading />

  if (error || !stock) {
    return (
      <ErrorState
        message={error || '종목을 찾을 수 없습니다.'}
        onRetry={refetch}
      />
    )
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <h1>관심 종목 수정</h1>
          <p>{stock.name}의 투자 정보를 수정하세요.</p>
        </div>
      </div>

      <StockForm
        key={stock.id}
        initialValues={stock}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/stocks/${id}`)}
        submitLabel="변경 사항 저장"
      />
    </section>
  )
}
