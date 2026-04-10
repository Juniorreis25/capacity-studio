import { NextRequest, NextResponse } from 'next/server'
import { gerarCriativos } from '@/src/pipeline/orchestrator'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { dados, config } = body

    // Como é uma rota API que pode demorar (Puppeteer + AI), 
    // idealmente usaríamos um sistema de filas/status.
    // Para o MVP, faremos o processamento direto e o cliente aguarda (timeout longo).
    
    // NOTA: Em produção (Vercel), isto falharia por tempo limite.
    // Mas o prompt pede rodando localmente.
    
    const resultado = await gerarCriativos(dados, config, (etapa, progresso) => {
      console.log(`[PIPELINE] ${etapa}: ${progresso}%`)
    })

    return NextResponse.json(resultado)
  } catch (error: any) {
    console.error('Erro na rota de geração:', error)
    return NextResponse.json(
      { error: error.message || 'Erro interno no servidor' },
      { status: 500 }
    )
  }
}
