
import { useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import useStocks from '../hooks/useStocks'

import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

export default function HomePage() {
  const { user, loading } = useAuth()

  if (loading) return <Loading />

  return user ? <Dashboard /> : <Welcome />
}

function Welcome() {
  const navigate = useNavigate()

  return (
    <section className="page welcome-page">
      <p className="eyebrow">WHY LAB</p>

      <h1>WHY 투자 대시보드</h1>

      <p>
        왜 이 기업에 투자해야 하는가?
        투자 근거와 위험 요인을 기록하고
        장기적인 성장 가능성을 추적하세요.
      </p>

      <div className="button-group">
        <Button onClick={() => navigate('/signup')}>
          시작하기
        </Button>

        <Button
          variant="secondary"
          onClick={() => navigate('/login')}
        >
          로그인
        </Button>
      </div>
    </section>
  )
}

function Dashboard() {
  const navigate = useNavigate()

  const { stocks, loading, error, refetch } = useStocks()

  const stats = useMemo(() => ({
    total: stocks.length,
    interested: stocks.filter(
      (stock) => stock.status === '관심'
    ).length,
    review: stocks.filter(
      (stock) => stock.status === '매수 검토'
    ).length,
    tracking: stocks.filter(
      (stock) => stock.status === '장기 추적'
    ).length,
    hold: stocks.filter(
      (stock) => stock.status === '보류'
    ).length
  }), [stocks])

  const statusItems = [
    { label: '관심', count: stats.interested, color: 'interest' },
    { label: '매수 검토', count: stats.review, color: 'review' },
    { label: '장기 추적', count: stats.tracking, color: 'tracking' },
    { label: '보류', count: stats.hold, color: 'hold' }
  ]

  if (loading) return <Loading />

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />
  }

  return (
    <section className="page dashboard">
      <div className="page-heading">
        <div>
          <p className="eyebrow">WHY LAB</p>
          <h1>WHY 투자 대시보드</h1>
          <p>투자 기회를 발견하고 성장 가능성을 추적하세요.</p>
        </div>

        <Button onClick={() => navigate('/stocks/new')}>
          + 종목 등록
        </Button>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <span>전체 관심 종목</span>
          <strong>{stats.total}</strong>
        </div>

        {statusItems.map((item) => (
          <div
            key={item.label}
            className={`stat-card ${item.color}`}
          >
            <span>{item.label}</span>
            <strong>{item.count}</strong>
          </div>
        ))}
      </div>

      <div className="dashboard-panel">
        <h2>투자 상태별 현황</h2>

        {statusItems.map((item) => (
          <div className="status-row" key={item.label}>
            <span>{item.label}</span>

            <div className="status-track">
              <div
                className={`status-fill ${item.color}`}
                style={{
                  width: `${stats.total
                    ? item.count / stats.total * 100
                    : 0}%`
                }}
              />
            </div>

            <strong>{item.count}개</strong>
          </div>
        ))}
      </div>

      <div className="dashboard-panel">
        <h2>최근 등록 종목</h2>

        {stocks.length === 0 ? (
          <p>아직 등록된 관심 종목이 없습니다.</p>
        ) : (
          <div className="recent-stocks">
            {stocks.slice(0, 5).map((stock) => (
              <Link
                key={stock.id}
                to={`/stocks/${stock.id}`}
                className="recent-stock"
              >
                <div>
                  <strong>{stock.name}</strong>
                  <p>{stock.ticker} · {stock.sector}</p>
                </div>

                <span>{stock.status}</span>
              </Link>
            ))}
          </div>
        )}

        <Button
          variant="secondary"
          onClick={() => navigate('/stocks')}
        >
          전체 종목 보기
        </Button>
      </div>
    </section>
  )
}
