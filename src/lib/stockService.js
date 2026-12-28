import { supabase } from './supabase'

export async function getStocks() {
  const { data, error } = await supabase
    .from('stocks')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}

export async function getStock(id) {
  const { data, error } = await supabase
    .from('stocks')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error

  return data
}

export async function createStock(stock) {
  const { data, error } = await supabase
    .from('stocks')
    .insert(stock)
    .select()
    .single()

  if (error) throw error

  return data
}

export async function updateStock(id, stock) {
  const { data, error } = await supabase
    .from('stocks')
    .update(stock)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return data
}

export async function deleteStock(id) {
  const { error } = await supabase
    .from('stocks')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw error
}
