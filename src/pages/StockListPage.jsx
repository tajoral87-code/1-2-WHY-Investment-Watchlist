import { useState, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

import useStocks from '../hooks/useStocks'
import Button from '../components/Button'
import SearchBar from '../components/SearchBar'
import Select from '../components/Select'
import StockList from '../components/StockList'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

const statusOptions = [
  { value: '전체', label: '전체 상태' },
  { value: '관심', label: '관심' },
  { value: '매수 검토', label: '매수 검토' },
  { value: '장기 추적', label: '장기 추적' },
  { value: '보류', label: '보류' }
]

export default function StockListPage() {
  const navigate = useNavigate()
  const { stocks, loading, error, refetch } = useStocks()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('전체')

  const filteredStocks = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return stocks.filter((stock) => {
      const matchesSearch =
        stock.name.toLowerCase().includes(keyword) ||
        stock.ticker.toLowerCase().includes(keyword)

      const matchesStatus =
        status === '전체' || stock.status === status

      return matchesSearch && matchesStatus
    })
  }, [stocks, search, status])

  const handleCreate = useCallback(() => {
    navigate('/stocks/new')
  }, [navigate])

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <h1>관심 종목 목록</h1>
          <p>투자 기회와 기업의 성장 가능성을 관리하세요.</p>
        </div>

        <Button onClick={handleCreate}>
          + 종목 등록
        </Button>
      </div>

      <div className="filter-bar">
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <Select
          label="투자 상태"
          name="statusFilter"
          value={status}
          options={statusOptions}
          onChange={(event) => setStatus(event.target.value)}
        />
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState
          message={error}
          onRetry={refetch}
        />
      ) : (
        <>
          <p>
            전체 {stocks.length}개 · 검색 결과 {filteredStocks.length}개
          </p>

          {stocks.length > 0 && filteredStocks.length === 0 ? (
            <p className="state-box">
              검색 조건에 맞는 종목이 없습니다.
            </p>
          ) : (
            <StockList
              stocks={filteredStocks}
              onCreate={handleCreate}
            />
          )}
        </>
      )}
    </section>
  )
}
