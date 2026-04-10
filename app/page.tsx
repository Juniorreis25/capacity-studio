'use client'

import React, { useState } from 'react'
import FormularioEntrada from '@/components/FormularioEntrada'
import ProgressoGeracao from '@/components/ProgressoGeração'
import CardCriativo from '@/components/CardCriativo'
import { DadosFormulario, ConfiguracaoSaida, ResultadoLote } from '@/src/types'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [etapa, setEtapa] = useState('')
  const [progresso, setProgresso] = useState(0)
  const [resultado, setResultado] = useState<ResultadoLote | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  const handleGerar = async (dados: DadosFormulario, config: ConfiguracaoSaida) => {
    setLoading(true)
    setResultado(null)
    setErro(null)
    setEtapa('Iniciando pipeline...')
    setProgresso(5)

    try {
      // Como não temos WebSockets no MVP simples, simulamos o progresso enquanto a rota API roda
      // Em um ambiente real, a rota mandaria eventos SSE ou usaríamos polling de status no BD.
      
      const interval = setInterval(() => {
        setProgresso(prev => {
          if (prev >= 90) return prev
          return prev + 1
        })
      }, 1000)

      const response = await fetch('/api/gerar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dados, config })
      })

      clearInterval(interval)

      const data = await response.json()
      
      if (!response.ok) throw new Error(data.error || 'Erro ao gerar criativos')

      setProgresso(100)
      setEtapa('Lote gerado com sucesso!')
      setResultado(data)
    } catch (e: any) {
      setErro(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex justify-between items-center py-6 border-b border-[#2a2b5a]">
        <div className="flex items-center gap-4">
           <svg className="w-12 h-12" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" fill="none" stroke="#3769FE" stroke-width="20"/>
              <path d="M100 60 Q140 60 140 100 Q140 140 100 140" fill="none" stroke="#01CDCA" stroke-width="20"/>
              <circle cx="100" cy="100" r="20" fill="white"/>
           </svg>
           <div>
              <h1 className="text-3xl font-black tracking-tighter">CAPACITY <span className="text-[#3769FE]">STUDIO</span></h1>
              <div className="flex gap-4 mt-1">
                <p className="text-[10px] font-bold text-[#3769FE] uppercase tracking-[0.2em] border-r border-white/10 pr-4">Novo Lote</p>
                <a href="/galeria" className="text-[10px] font-bold text-[#8b8fbc] uppercase tracking-[0.2em] hover:text-[#01cdca] transition-colors">Galeria de Criativos</a>
              </div>
           </div>
        </div>
        <div className="text-right">
           <span className="text-[10px] font-bold text-white/50 block">STATUS DO SISTEMA</span>
           <span className="text-xs font-bold text-[#01cdca] flex items-center justify-end gap-2">
              <span className="w-2 h-2 rounded-full bg-[#01cdca] animate-pulse"></span>
              ONLINE · PIPELINE V1.0
           </span>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Lado Esquerdo - Formulário */}
        <div className="lg:col-span-12">
          {!resultado && !loading && (
            <div className="max-w-4xl mx-auto">
               <FormularioEntrada onGerar={handleGerar} loading={loading} />
            </div>
          )}

          {loading && (
            <div className="max-w-2xl mx-auto pt-20">
              <ProgressoGeracao etapa={etapa} percentual={progresso} />
            </div>
          )}

          {erro && (
            <div className="max-w-2xl mx-auto p-6 bg-red-900/20 border border-red-500 rounded-lg text-red-100 mb-8">
              <h4 className="font-bold flex items-center gap-2">
                ⚠️ Erro no Processamento
              </h4>
              <p className="text-sm mt-1">{erro}</p>
              <button 
                onClick={() => setErro(null)}
                className="mt-4 text-xs font-bold underline"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {resultado && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-black text-white">{resultado.evento}</h2>
                  <p className="text-[#8b8fbc]">Foram gerados {resultado.criativos.length} criativos para este lote.</p>
                </div>
                <div className="flex gap-4">
                   <button 
                     onClick={() => setResultado(null)}
                     className="px-6 py-3 border border-[#2a2b5a] text-white rounded font-bold hover:bg-[#1a1b49]"
                   >
                     Novo Lote
                   </button>
                   <a 
                     href={`/output/${resultado.zipPath}`}
                     className="px-6 py-3 bg-[#01cdca] text-[#1a1b49] rounded font-black flex items-center gap-2 hover:bg-[#00f0ec] transition-all"
                   >
                     BAIXAR TODOS (ZIP)
                   </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resultado.criativos.map(criativo => (
                  <CardCriativo key={criativo.id} criativo={criativo} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Footer */}
      <footer className="text-center py-12 border-t border-[#2a2b5a] text-[#8b8fbc] text-xs">
        <p>© 2026 Capacity Studio · Todos os direitos reservados à Capacity Treinamentos</p>
      </footer>
    </main>
  )
}
