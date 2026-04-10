import { NextRequest, NextResponse } from 'next/server'
import { listarLotes } from '@/src/services/lotes-service'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const tipo = searchParams.get('tipo') as 'evento' | 'informativo' | null
  const canal = searchParams.get('canal') || undefined
  const busca = searchParams.get('busca') || undefined
  const limite = parseInt(searchParams.get('limite') || '20')
  const offset = parseInt(searchParams.get('offset') || '0')

  try {
    const resultado = await listarLotes({ tipo: tipo || undefined, canal, busca, limite, offset })
    return NextResponse.json(resultado)
  } catch (error) {
    console.error('Erro na API da galeria:', error)
    return NextResponse.json({ error: 'Erro ao buscar galeria' }, { status: 500 })
  }
}
