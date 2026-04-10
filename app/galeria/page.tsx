'use client'

import React, { useState, useEffect } from 'react'
import { Lote, Criativo } from '@/src/types/database'
import Link from 'next/link'

export default function GaleriaPage() {
  const [lotes, setLotes] = useState<Lote[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [filtroTipo, setFiltroTipo] = useState('')
  const [busca, setBusca] = useState('')
  const [loteSelecionado, setLoteSelecionado] = useState<(Lote & { criativos: Criativo[] }) | null>(null)
  const [modalAberto, setModalAberto] = useState(false)

  useEffect(() => {
    carregarLotes()
  }, [filtroTipo, busca])

  async function carregarLotes() {
    setLoading(true)
    try {
      const resp = await fetch(`/api/galeria?tipo=${filtroTipo}&busca=${busca}`)
      const data = await resp.json()
      setLotes(data.lotes || [])
      setTotal(data.total || 0)
    } finally {
      setLoading(false)
    }
  }

  async function verDetalhes(loteId: string) {
    const resp = await fetch(`/api/galeria/${loteId}`)
    const data = await resp.json()
    setLoteSelecionado(data)
    setModalAberto(true)
  }

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex justify-between items-center py-6 border-b border-[#2a2b5a]">
        <div className="flex items-center gap-4">
           <Link href="/">
             <svg className="w-10 h-10 cursor-pointer" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#3769FE" strokeWidth="20"/>
                <path d="M100 60 Q140 60 140 100 Q140 140 100 140" fill="none" stroke="#01CDCA" strokeWidth="20"/>
                <circle cx="100" cy="100" r="20" fill="white"/>
             </svg>
           </Link>
           <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase">Galeria de <span className="text-[#3769FE]">Criativos</span></h1>
              <p className="text-xs font-bold text-[#8b8fbc] uppercase tracking-[0.2em]">{total} Lotes Gerados</p>
           </div>
        </div>
        <Link href="/" className="px-6 py-3 bg-[#3769FE] text-white rounded font-bold hover:bg-[#2855e0] transition-all">
          + NOVO LOTE
        </Link>
      </header>

      {/* Filtros */}
      <div className="flex flex-col md:flex-row gap-4 bg-[#1a1b49] p-4 rounded-lg border border-[#2a2b5a]">
        <input 
          type="text" 
          placeholder="Buscar por nome do evento..."
          className="flex-grow bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 outline-none focus:border-[#3769FE]"
          value={busca}
          onChange={e => setBusca(e.target.value)}
        />
        <select 
          className="bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 outline-none focus:border-[#3769FE] min-w-[150px]"
          value={filtroTipo}
          onChange={e => setFiltroTipo(e.target.value)}
        >
          <option value="">Todos os Tipos</option>
          <option value="evento">Eventos</option>
          <option value="informativo">Informativos</option>
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01cdca]"></div>
        </div>
      ) : lotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lotes.map(lote => (
            <div key={lote.id} className="bg-[#1a1b49] border border-[#2a2b5a] rounded-xl overflow-hidden hover:border-[#3769FE] transition-all group">
               <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                     <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider ${
                        lote.tipo === 'evento' ? 'bg-[#01cdca]/10 text-[#01cdca]' : 'bg-white/10 text-white'
                     }`}>
                        {lote.tipo}
                     </span>
                     <span className="text-[10px] font-bold text-[#8b8fbc]">
                        {new Date(lote.gerado_em).toLocaleDateString('pt-BR')}
                     </span>
                  </div>
                  
                  <h3 className="text-xl font-black text-white leading-tight min-h-[3.5rem] line-clamp-2">
                    {lote.nome_evento}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {lote.canais.slice(0, 3).map((canal, idx) => (
                      <span key={idx} className="text-[9px] font-bold bg-[#3769FE]/10 text-[#3769FE] px-2 py-1 rounded">
                        {canal.toUpperCase()}
                      </span>
                    ))}
                    {lote.canais.length > 3 && (
                      <span className="text-[9px] font-bold bg-[#2a2b5a] text-white px-2 py-1 rounded">
                        +{lote.canais.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#2a2b5a]">
                     <button 
                       onClick={() => verDetalhes(lote.id)}
                       className="text-xs font-black text-[#01cdca] hover:underline"
                     >
                       VER CRIATIVOS
                     </button>
                     {lote.zip_url && (
                       <a href={lote.zip_url} className="p-2 bg-[#2a2b5a] rounded hover:bg-[#3769FE] transition-colors">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12 a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                          </svg>
                       </a>
                     )}
                  </div>
               </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 space-y-6 bg-[#1a1b49]/50 rounded-xl border border-[#2a2b5a] border-dashed">
          <p className="text-[#8b8fbc]">Nenhum lote gerado ainda.</p>
          <Link href="/" className="inline-block px-8 py-4 bg-[#3769FE] text-white rounded-lg font-black hover:scale-105 transition-transform">
            GERAR PRIMEIRO LOTE
          </Link>
        </div>
      )}

      {/* Modal Detalhes */}
      {modalAberto && loteSelecionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-[#1a1b49] w-full max-w-5xl max-h-[90vh] rounded-2xl border border-[#2a2b5a] flex flex-col overflow-hidden">
              <div className="p-6 border-b border-[#2a2b5a] flex justify-between items-center">
                 <div>
                    <h2 className="text-2xl font-black text-white">{loteSelecionado.nome_evento}</h2>
                    <p className="text-xs font-bold text-[#8b8fbc]">{loteSelecionado.criativos.length} peças geradas</p>
                 </div>
                 <button 
                   onClick={() => setModalAberto(false)}
                   className="p-2 hover:bg-white/10 rounded-full"
                 >
                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                   </svg>
                 </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loteSelecionado.criativos.map((c) => (
                       <div key={c.id} className="bg-[#0f0f23] rounded-lg border border-[#2a2b5a] overflow-hidden group">
                          <div className="aspect-[4/5] bg-gray-800 relative">
                             {c.png_url && (
                               <img src={c.png_url} alt={c.headline} className="w-full h-full object-cover" />
                             )}
                             <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                <a href={c.html_url!} target="_blank" className="p-3 bg-[#3769FE] rounded-full hover:scale-110 transition-transform">
                                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                   </svg>
                                </a>
                                <a href={c.png_url!} download className="p-3 bg-[#01cdca] rounded-full hover:scale-110 transition-transform">
                                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12 a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                   </svg>
                                </a>
                             </div>
                          </div>
                          <div className="p-4 space-y-1">
                             <div className="flex justify-between text-[10px] font-black text-[#8b8fbc]">
                                <span>{c.canal.toUpperCase()}</span>
                                <span className="text-[#3769FE]">{c.angulo.toUpperCase()}</span>
                             </div>
                             <p className="text-sm font-bold text-white line-clamp-1">{c.headline}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-12 border-t border-[#2a2b5a] text-[#8b8fbc] text-xs">
        <p>© 2026 Capacity Studio · Todos os direitos reservados à Capacity Treinamentos</p>
      </footer>
    </main>
  )
}
