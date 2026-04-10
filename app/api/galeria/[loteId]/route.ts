import { NextRequest, NextResponse } from 'next/server'
import { buscarLote } from '@/src/services/lotes-service'

export async function GET(
  request: NextRequest,
  { params }: { params: { loteId: string } }
) {
  try {
    const lote = await buscarLote(params.loteId)
    return NextResponse.json(lote)
  } catch (error) {
    console.error('Erro ao buscar lote específico:', error)
    return NextResponse.json({ error: 'Lote não encontrado' }, { status: 404 })
  }
}
