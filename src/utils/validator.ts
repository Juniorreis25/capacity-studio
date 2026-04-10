import { DadosFormulario } from '../types'

export function validarDados(dados: DadosFormulario): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!dados.tipo) {
    errors.push('Tipo de criativo é obrigatório')
    return { valid: false, errors }
  }

  if (dados.tipo === 'evento') {
    if (!dados.nomeEvento) errors.push('Nome do evento é obrigatório')
    if (!dados.temaCentral) errors.push('Tema central é obrigatório')
    if (!dados.datas) errors.push('Datas são obrigatórias')
    if (!dados.localFormato) errors.push('Local e formato são obrigatórios')
    if (!dados.publicoAlvo) errors.push('Público-alvo é obrigatório')
    if (!dados.cargaHoraria) errors.push('Carga horária é obrigatória')
    
    if (!dados.briefingVisual) {
      errors.push('Briefing visual é obrigatório')
    } else {
      if (!dados.briefingVisual.universoTematico) errors.push('Universo temático é obrigatório')
      if (!dados.briefingVisual.perfilPublico) errors.push('Perfil do público é obrigatório')
      if (!dados.briefingVisual.sensacaoDesejada) errors.push('Sensação desejada é obrigatória')
    }
  } else {
    if (!dados.subtipo) errors.push('Subtipo informativo é obrigatório')
    if (!dados.tema) errors.push('Tema é obrigatório')
    if (!dados.mensagemPrincipal) errors.push('Mensagem principal é obrigatória')
    
    if (dados.subtipo === 'dado-estatistica' && !dados.dadoDestaque) {
      errors.push('Dado em destaque é obrigatório para este subtipo')
    }
  }

  return {
    valid: errors.length === 0,
    errors
  }
}
