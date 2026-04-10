'use client'

import React, { useState } from 'react'
import { DadosFormulario, TipoCriativo, SubtipoInformativo, SensacaoDesejada, Canal, ConfiguracaoSaida } from '@/src/types'

interface Props {
  onGerar: (dados: DadosFormulario, config: ConfiguracaoSaida) => void
  loading: boolean
}

export default function FormularioEntrada({ onGerar, loading }: Props) {
  const [tipo, setTipo] = useState<TipoCriativo>('evento')
  
  // Estado Evento
  const [dadosEvento, setDadosEvento] = useState({
    urlEvento: '',
    nomeEvento: '',
    temaCentral: '',
    datas: '',
    localFormato: '',
    publicoAlvo: '',
    cargaHoraria: '',
    palestrantes: '',
    vagas: '',
    linkInscricao: '',
    certificadoIncluso: true,
    sensacao: 'transformacao-digital' as SensacaoDesejada,
    estiloImagem: 'abstrato' as 'abstrato' | 'fotorrealista',
    universoTematico: 'Licitações e Contratos Públicos',
    perfilPublico: ''
  })

  const [identidadeVisual, setIdentidadeVisual] = useState<any>(null)

  const [loadingExtrair, setLoadingExtrair] = useState(false)
  const [erroExtrair, setErroExtrair] = useState<string | null>(null)

  const handleExtrair = async () => {
    if (!dadosEvento.urlEvento) return
    
    setLoadingExtrair(true)
    setErroExtrair(null)
    
    try {
      const response = await fetch('/api/extrair-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: dadosEvento.urlEvento })
      })
      
      const data = await response.json()
      
      if (!response.ok) throw new Error(data.error || 'Falha na extração')
      
      setDadosEvento(prev => ({
        ...prev,
        nomeEvento: data.nomeEvento || prev.nomeEvento,
        temaCentral: data.temaCentral || prev.temaCentral,
        datas: data.datas || prev.datas,
        localFormato: data.localFormato || prev.localFormato,
        publicoAlvo: data.publicoAlvo || prev.publicoAlvo,
        cargaHoraria: data.cargaHoraria || prev.cargaHoraria,
        palestrantes: data.palestrantes || prev.palestrantes,
        linkInscricao: data.linkInscricao || prev.linkInscricao,
        sensacao: data.sensacaoDesejada || prev.sensacao
      }))

      if (data.corPrimaria) {
        setIdentidadeVisual(data)
      }
    } catch (err: any) {
      setErroExtrair(err.message)
    } finally {
      setLoadingExtrair(false)
    }
  }

  const [universoSelecionado, setUniversoSelecionado] = useState('Licitações e Contratos Públicos')

  const handleUniversoChange = (val: string) => {
    setUniversoSelecionado(val)
    if (val !== 'Outro') {
      setDadosEvento({ ...dadosEvento, universoTematico: val })
    } else {
      setDadosEvento({ ...dadosEvento, universoTematico: '' })
    }
  }

  // Estado Informativo
  const [dadosInformativo, setDadosInformativo] = useState({
    subtipo: 'alerta-normativo' as SubtipoInformativo,
    tema: '',
    mensagemPrincipal: '',
    dadoDestaque: '',
    fonteDado: ''
  })

  // Estado Configuração
  const [config, setConfig] = useState<ConfiguracaoSaida>({
    quantidadeCriativos: 3,
    canais: 'automatico'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    let dados: DadosFormulario
    if (tipo === 'evento') {
      dados = {
        tipo: 'evento',
        ...dadosEvento,
        briefingVisual: {
          universoTematico: dadosEvento.universoTematico,
          perfilPublico: dadosEvento.perfilPublico,
          sensacaoDesejada: dadosEvento.sensacao,
          estiloImagem: dadosEvento.estiloImagem
        },
        identidadeVisual: identidadeVisual || undefined
      } as any
    } else {
      dados = {
        tipo: 'informativo',
        ...dadosInformativo
      }
    }

    onGerar(dados, config)
  }

  const isFormValid = () => {
    if (tipo === 'evento') {
      return !!(dadosEvento.nomeEvento && dadosEvento.temaCentral && dadosEvento.datas && 
                dadosEvento.localFormato && dadosEvento.publicoAlvo && dadosEvento.cargaHoraria &&
                dadosEvento.universoTematico && dadosEvento.perfilPublico)
    }
    return !!(dadosInformativo.tema && dadosInformativo.mensagemPrincipal)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-[#1a1b49] p-8 rounded-xl border border-[#2a2b5a]">
      {/* Seção A - Tipo */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setTipo('evento')}
          className={`p-6 rounded-lg border-2 transition-all text-left ${
            tipo === 'evento' ? 'border-[#3769FE] bg-[#3769FE]/10' : 'border-[#2a2b5a] hover:border-[#3769FE]/50'
          }`}
        >
          <div className="text-xl font-bold mb-1">Pipeline Evento</div>
          <div className="text-sm text-[#8b8fbc]">Cursos, congressos e seminários com imagem AI.</div>
        </button>
        <button
          type="button"
          onClick={() => setTipo('informativo')}
          className={`p-6 rounded-lg border-2 transition-all text-left ${
            tipo === 'informativo' ? 'border-[#3769FE] bg-[#3769FE]/10' : 'border-[#2a2b5a] hover:border-[#3769FE]/50'
          }`}
        >
          <div className="text-xl font-bold mb-1">Pipeline Informativo</div>
          <div className="text-sm text-[#8b8fbc]">Dicas, alertas e dados em HTML/CSS puro.</div>
        </button>
      </div>

      {tipo === 'evento' ? (
        <div className="space-y-6">
          <h3 className="text-2xl font-extrabold text-[#01cdca]">Dados do Evento</h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-[#0f0f23] rounded-lg border border-[#3769FE]/20 mb-6">
              <label className="block text-xs font-bold text-[#3769FE] uppercase tracking-wider mb-2">
                URL da página do evento (opcional)
              </label>
              <div className="flex gap-2">
                <input 
                  type="url" 
                  className="flex-grow bg-[#1a1b49] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="https://..."
                  value={dadosEvento.urlEvento}
                  onChange={e => setDadosEvento({...dadosEvento, urlEvento: e.target.value})}
                />
                <button
                  type="button"
                  onClick={handleExtrair}
                  disabled={loadingExtrair || !dadosEvento.urlEvento}
                  className={`px-6 rounded font-bold transition-all ${
                    loadingExtrair 
                      ? 'bg-gray-600' 
                      : 'bg-[#01cdca] text-[#1a1b49] hover:bg-[#00f0ec]'
                  }`}
                >
                  {loadingExtrair ? 'Extraindo...' : 'Extrair dados'}
                </button>
              </div>
              {erroExtrair && (
                <p className="text-red-400 text-xs mt-2">⚠️ {erroExtrair}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Nome Oficial do Evento</label>
              <input 
                type="text" 
                required
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                placeholder="Ex: Contratações Summit Espírito Santo 2026"
                value={dadosEvento.nomeEvento}
                onChange={e => setDadosEvento({...dadosEvento, nomeEvento: e.target.value})}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Tema Central</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: A nova era das licitações pública"
                  value={dadosEvento.temaCentral}
                  onChange={e => setDadosEvento({...dadosEvento, temaCentral: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Datas</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: 27, 28 e 29 de abril de 2026"
                  value={dadosEvento.datas}
                  onChange={e => setDadosEvento({...dadosEvento, datas: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Local e Formato</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: Vitória — ES · Presencial"
                  value={dadosEvento.localFormato}
                  onChange={e => setDadosEvento({...dadosEvento, localFormato: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Carga Horária</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: 3 dias de imersão"
                  value={dadosEvento.cargaHoraria}
                  onChange={e => setDadosEvento({...dadosEvento, cargaHoraria: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Público-alvo</label>
              <textarea 
                required
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none h-24"
                placeholder="Descreva quem deve participar..."
                value={dadosEvento.publicoAlvo}
                onChange={e => setDadosEvento({...dadosEvento, publicoAlvo: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Palestrantes (opcional)</label>
                <input 
                  type="text" 
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: Dra. Maria Silva, Prof. João Rocha"
                  value={dadosEvento.palestrantes}
                  onChange={e => setDadosEvento({...dadosEvento, palestrantes: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Link de Inscrição (opcional)</label>
                <input 
                  type="text" 
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: https://inscricao.com.br"
                  value={dadosEvento.linkInscricao}
                  onChange={e => setDadosEvento({...dadosEvento, linkInscricao: e.target.value})}
                />
              </div>
            </div>
          </div>

          {identidadeVisual && (
            <div className="p-6 bg-[#0f0f23] rounded-xl border border-[#01cdca]/30 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-bold text-[#01cdca]">Identidade Visual Identificada</h4>
                <button 
                  type="button" 
                  onClick={() => setIdentidadeVisual(null)}
                  className="text-xs text-[#8b8fbc] hover:text-white"
                >
                  Limpar análise
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    {identidadeVisual.paletaCores?.map((cor: string, i: number) => (
                      <div key={i} className="group relative">
                        <div 
                          className="w-10 h-10 rounded-full border border-white/10 shadow-lg"
                          style={{ backgroundColor: cor }}
                        />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity bg-black px-1 rounded">{cor}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="text-[#8b8fbc]">Estilo:</span> <span className="text-white capitalize font-medium">{identidadeVisual.estiloVisual}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-[#8b8fbc]">Sensação:</span> <span className="text-white capitalize font-medium">{identidadeVisual.sensacaoDesejada?.replace('-', ' ')}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#3769FE] uppercase">Elementos Gráficos</div>
                  <div className="flex flex-wrap gap-2">
                    {identidadeVisual.elementosGraficos?.map((el: string, i: number) => (
                      <span key={i} className="text-[10px] bg-[#3769FE]/10 border border-[#3769FE]/30 px-2 py-1 rounded text-[#3769FE]">
                        {el}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {identidadeVisual.logoEvento?.presente && (
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-500/50"></div>
                  <p className="text-xs text-[#8b8fbc]">
                    <span className="text-white font-medium">Logo detectado:</span> {identidadeVisual.logoEvento.descricao}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="pt-6 border-t border-[#2a2b5a] space-y-4">
            <h4 className="text-xl font-bold text-[#01cdca]">Direção Visual da Imagem</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Universo Temático</label>
                <select 
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  value={universoSelecionado}
                  onChange={e => handleUniversoChange(e.target.value)}
                >
                  <option value="Licitações e Contratos Públicos">Licitações e Contratos Públicos</option>
                  <option value="Previdência Pública e RPPS">Previdência Pública e RPPS</option>
                  <option value="Fiscalização Contratual">Fiscalização Contratual</option>
                  <option value="Governança e Inteligência Artificial">Governança e Inteligência Artificial</option>
                  <option value="Gestão de Pessoas no Setor Público">Gestão de Pessoas no Setor Público</option>
                  <option value="Cerimonial, Protocolo e Solenidades">Cerimonial, Protocolo e Solenidades</option>
                  <option value="Patrimônio Público">Patrimônio Público</option>
                  <option value="Pregão Eletrônico e Compras Públicas">Pregão Eletrônico e Compras Públicas</option>
                  <option value="Auditoria e Controle Interno">Auditoria e Controle Interno</option>
                  <option value="Outro">Outro (campo livre)</option>
                </select>
              </div>
              {universoSelecionado === 'Outro' ? (
                <div>
                  <label className="block text-sm font-medium mb-1">Especifique o Tema</label>
                  <input 
                    type="text" 
                    required={universoSelecionado === 'Outro'}
                    className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                    placeholder="Digite o tema desejado..."
                    value={dadosEvento.universoTematico}
                    onChange={e => setDadosEvento({...dadosEvento, universoTematico: e.target.value})}
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium mb-1">Perfil do Público</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                    placeholder="Ex: Auditores e gestores sênior"
                    value={dadosEvento.perfilPublico}
                    onChange={e => setDadosEvento({...dadosEvento, perfilPublico: e.target.value})}
                  />
                </div>
              )}
            </div>
            {universoSelecionado === 'Outro' && (
              <div>
                <label className="block text-sm font-medium mb-1">Perfil do Público</label>
                <input 
                  type="text" 
                  className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                  placeholder="Ex: Auditores e gestores sênior"
                  value={dadosEvento.perfilPublico}
                  onChange={e => setDadosEvento({...dadosEvento, perfilPublico: e.target.value})}
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1">Sensação Desejada</label>
              <select 
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                value={dadosEvento.sensacao}
                onChange={e => setDadosEvento({...dadosEvento, sensacao: e.target.value as SensacaoDesejada})}
              >
                <option value="transformacao-digital">Transformação digital e inovação</option>
                <option value="autoridade-conformidade">Autoridade e conformidade jurídica</option>
                <option value="velocidade-decisao">Velocidade de decisão e governança</option>
                <option value="elegancia-protocolar">Elegância protocolar e cerimonial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Estilo da Imagem</label>
              <select 
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                value={dadosEvento.estiloImagem}
                onChange={e => setDadosEvento({...dadosEvento, estiloImagem: e.target.value as any})}
              >
                <option value="abstrato">Abstrato (Design Corporativo)</option>
                <option value="fotorrealista">Fotorrealista (Auditórios e Pessoas)</option>
              </select>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <h3 className="text-2xl font-extrabold text-[#01cdca]">Conteúdo Informativo</h3>
          <div className="space-y-4">
             <div>
              <label className="block text-sm font-medium mb-1">Subtipo</label>
              <select 
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                value={dadosInformativo.subtipo}
                onChange={e => setDadosInformativo({...dadosInformativo, subtipo: e.target.value as SubtipoInformativo})}
              >
                <option value="alerta-normativo">Alerta Normativo</option>
                <option value="dica-pratica">Dica Prática</option>
                <option value="dado-estatistica">Dado ou Estatística</option>
                <option value="posicionamento">Posicionamento Institucional</option>
                <option value="reflexao">Convite à Reflexão</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tema ou Assunto</label>
              <input 
                type="text" 
                required
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
                placeholder="Sobre o que é este post?"
                value={dadosInformativo.tema}
                onChange={e => setDadosInformativo({...dadosInformativo, tema: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Mensagem Principal</label>
              <textarea 
                required
                className="w-full bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none h-32"
                placeholder="O que você quer comunicar?"
                value={dadosInformativo.mensagemPrincipal}
                onChange={e => setDadosInformativo({...dadosInformativo, mensagemPrincipal: e.target.value})}
              />
            </div>
          </div>
        </div>
      )}

      {/* Seção D - Configuração */}
      <div className="pt-6 border-t border-[#2a2b5a] space-y-4">
        <h4 className="text-xl font-bold text-[#FFFFFF]">Configuração de Saída</h4>
        <div className="flex items-center gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Qtd. Criativos</label>
            <input 
              type="number" 
              min="1" max="10"
              className="w-24 bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 focus:border-[#3769FE] outline-none"
              value={config.quantidadeCriativos}
              onChange={e => setConfig({...config, quantidadeCriativos: parseInt(e.target.value)})}
            />
          </div>
          <div className="flex-grow">
             <label className="block text-sm font-medium mb-1">Distribuição</label>
             <div className="bg-[#0f0f23] border border-[#2a2b5a] rounded p-3 text-[#8b8fbc]">
               Distribuição automática entre canais (Feed, WhatsApp, Story...)
             </div>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !isFormValid()}
        className={`w-full p-4 rounded-lg font-extrabold text-xl transition-all ${
          loading || !isFormValid() 
            ? 'bg-gray-600 cursor-not-allowed' 
            : 'bg-[#3769FE] hover:bg-[#2855e0] shadow-lg shadow-[#3769FE]/20'
        }`}
      >
        {loading ? 'Gerando Lote...' : 'Gerar Criativos'}
      </button>
    </form>
  )
}
