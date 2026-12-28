import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import useStockDetail from '../hooks/useStockDetail'
import { deleteStock } from '../lib/stockService'

import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import ConfirmDialog from '../components/ConfirmDialog'

export default function StockDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { stock, loading, error, refetch } =
    useStockDetail(id)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  async function handleDelete() {
    setDeleting(true)
    setDeleteError('')

    try {
      await deleteStock(id)
      navigate('/stocks', { replace: true })
    } catch (err) {
      setDeleteError(`삭제 실패: ${err.message}`)
      setConfirmOpen(false)
    } finally {
      setDeleting(false)
    }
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
          <h1>{stock.name}</h1>
          <p>{stock.ticker} · {stock.market}</p>
        </div>
      </div>

      <div className="stock-detail">
        <dl>
          <dt>산업 분야</dt>
          <dd>{stock.sector}</dd>

          <dt>투자 상태</dt>
          <dd>{stock.status}</dd>

          <dt>목표 매수 가격</dt>
          <dd>
            {stock.target_price == null
              ? '미설정'
              : `${Number(stock.target_price).toLocaleString()} ${stock.currency}`}
          </dd>

          <dt>투자 근거 (Thesis)</dt>
          <dd>{stock.thesis}</dd>

          <dt>위험 요인</dt>
          <dd>{stock.risk || '미작성'}</dd>

          <dt>추가 메모</dt>
          <dd>{stock.notes || '미작성'}</dd>
        </dl>
      </div>

      {deleteError && (
        <p className="field-error" role="alert">
          {deleteError}
        </p>
      )}

      <div className="button-group">
        <Button
          variant="secondary"
          onClick={() => navigate('/stocks')}
        >
          목록으로
        </Button>

        <Button
          onClick={() => navigate(`/stocks/${id}/edit`)}
        >
          수정
        </Button>

        <Button
          variant="danger"
          onClick={() => setConfirmOpen(true)}
        >
          삭제
        </Button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        message={`${stock.name} 종목을 삭제하시겠습니까?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
        busy={deleting}
      />
    </section>
  )
}
