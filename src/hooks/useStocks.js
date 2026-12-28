import { useState, useEffect, useCallback } from 'react'
import { getStocks } from '../lib/stockService'
import { useAuth } from './useAuth'

export default function useStocks() {
  const { user } = useAuth()
  const userId = user?.id

  const [result, setResult] = useState(null)
  const [requestId, setRequestId] = useState(0)

  const refetch = useCallback(() => {
    setRequestId((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (!userId) return

    let active = true

    async function loadStocks() {
      try {
        const data = await getStocks()

        if (active) {
          setResult({
            userId,
            requestId,
            stocks: data,
            error: ''
          })
        }
      } catch (err) {
        if (active) {
          setResult({
            userId,
            requestId,
            stocks: [],
            error: err.message
          })
        }
      }
    }

    loadStocks()

    return () => {
      active = false
    }
  }, [userId, requestId])

  const isCurrent =
    result?.userId === userId &&
    result?.requestId === requestId

  return {
    stocks: isCurrent ? result.stocks : [],
    loading: Boolean(userId) && !isCurrent,
    error: isCurrent ? result.error : '',
    refetch
  }
}
