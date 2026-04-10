import { supabaseAdmin } from '@/src/lib/supabase'
import type { Lote, Criativo } from '@/src/types/database'

export async function criarLote(dados: Omit<Lote, 'id' | 'gerado_em'>): Promise<Lote> {
  const { data, error } = await supabaseAdmin
    .from('lotes')
    .insert(dados)
    .select()
    .single()
  if (error) throw new Error(`Erro ao criar lote: ${error.message}`)
  return data
}

export async function listarLotes(filtros?: {
  tipo?: 'evento' | 'informativo'
  canal?: string
  busca?: string
  limite?: number
  offset?: number
}): Promise<{ lotes: Lote[]; total: number }> {
  let query = supabaseAdmin
    .from('lotes')
    .select('*', { count: 'exact' })
    .order('gerado_em', { ascending: false })

  if (filtros?.tipo) query = query.eq('tipo', filtros.tipo)
  if (filtros?.canal) query = query.contains('canais', [filtros.canal])
  if (filtros?.busca) query = query.ilike('nome_evento', `%${filtros.busca}%`)
  if (filtros?.limite) query = query.limit(filtros.limite)
  if (filtros?.offset) query = query.range(
    filtros.offset,
    filtros.offset + (filtros.limite || 20) - 1
  )

  const { data, error, count } = await query
  if (error) throw new Error(`Erro ao listar lotes: ${error.message}`)
  return { lotes: data || [], total: count || 0 }
}

export async function buscarLote(id: string): Promise<Lote & { criativos: Criativo[] }> {
  const { data, error } = await supabaseAdmin
    .from('lotes')
    .select('*, criativos(*)')
    .eq('id', id)
    .single()
  if (error) throw new Error(`Erro ao buscar lote: ${error.message}`)
  return data
}

export async function atualizarZipUrl(id: string, zipUrl: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('lotes')
    .update({ zip_url: zipUrl } as never)
    .eq('id', id)
  if (error) throw new Error(`Erro ao atualizar zip_url: ${error.message}`)
}
