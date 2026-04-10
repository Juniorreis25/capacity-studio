import React from 'react'

interface Props {
  etapa: string
  percentual: number
}

export default function ProgressoGeracao({ etapa, percentual }: Props) {
  return (
    <div className="bg-[#1a1b49] p-8 rounded-xl border border-[#3769FE]/30 shadow-2xl space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-xs uppercase font-bold text-[#8b8fbc] tracking-widest">Processando</span>
          <h3 className="text-xl font-bold text-white">{etapa}</h3>
        </div>
        <span className="text-2xl font-black text-[#01cdca]">{percentual}%</span>
      </div>
      
      <div className="w-full h-3 bg-[#0f0f23] rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#3769FE] to-[#01cdca] transition-all duration-500 ease-out"
          style={{ width: `${percentual}%` }}
        />
      </div>
      
      <p className="text-sm text-[#8b8fbc] italic">
        Aguarde, estamos gerando o copy e renderizando as artes via Puppeteer...
      </p>
    </div>
  )
}
