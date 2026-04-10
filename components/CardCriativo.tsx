import React from 'react'
import { CriativoGerado } from '@/src/types'

interface Props {
  criativo: CriativoGerado
}

export default function CardCriativo({ criativo }: Props) {
  return (
    <div className="bg-[#1a1b49] border border-[#2a2b5a] rounded-xl overflow-hidden shadow-xl transition-all hover:border-[#3769FE]">
      <div className="aspect-square relative bg-[#0f0f23] flex items-center justify-center p-4">
        {/* Usando path relativo no public para exibir o PNG */}
        <img 
          src={`/output/${criativo.pngPath}`} 
          alt={`Criativo ${criativo.id}`}
          className="max-h-full object-contain shadow-2xl"
        />
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#01cdca] tracking-widest">{criativo.canal}</span>
            <h4 className="font-bold text-white capitalize">{criativo.angulo.replace('-', ' ')}</h4>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <a 
            href={`/output/${criativo.htmlPath}`} 
            target="_blank"
            className="text-center py-2 text-xs font-bold border border-[#3769FE] text-[#3769FE] rounded hover:bg-[#3769FE] hover:text-white transition-all"
          >
            Ver Browser
          </a>
          <a 
            href={`/output/${criativo.pngPath}`} 
            download
            className="text-center py-2 text-xs font-bold bg-[#3769FE] text-white rounded hover:bg-[#2855e0] transition-all"
          >
            Baixar PNG
          </a>
        </div>
      </div>
    </div>
  )
}
