import { useState, useEffect, useCallback } from 'react'
import { getStock } from '../lib/stockService'
import { useAuth } from './useAuth'

export default function useStockDetail(id) {
  const { user } = useAuth()
  const userId = user?.id

  const [result, setResult] = useState(null)
  const [requestId, setRequestId] = useState(0)

  const refetch = useCallback(() => {
    setRequestId((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (!userId || !id) return

    let active = true

    async function loadStock() {
      try {
        const data = await getStock(id)

        if (active) {
          setResult({
            userId,
            id,
            requestId,
            stock: data,
            error: ''
          })
        }
      } catch (err) {
        if (active) {
          setResult({
            userId,
            id,
            requestId,
            stock: null,
            error: err.message
          })
        }
      }
    }

    loadStock()

    return () => {
      active = false
    }
  }, [userId, id, requestId])

  const isCurrent =
    result?.userId === userId &&
    result?.id === id &&
    result?.requestId === requestId

  return {
    stock: isCurrent ? result.stock : null,
    loading: Boolean(userId && id) && !isCurrent,
    error: isCurrent ? result.error : '',
    refetch
  }
}
