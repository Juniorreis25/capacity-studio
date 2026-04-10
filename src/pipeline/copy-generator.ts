import Anthropic from '@anthropic-ai/sdk'
import { COPY_SYSTEM_PROMPT } from '../prompts/copy-system-prompt'
import { DadosFormulario, PlanoAngulo, CopyGerado } from '../types'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export async function gerarCopy(
  dados: DadosFormulario,
  plano: PlanoAngulo[]
): Promise<CopyGerado[]> {
  const prompt = `
    Gere copies para os seguintes criativos baseados neste briefing:
    
    BRIEFING:
    ${JSON.stringify(dados, null, 2)}
    
    PLANO DE ÂNGULOS E CANAIS:
    ${JSON.stringify(plano, null, 2)}
    
    Lembre-se: Use o tom de voz da Capacity e siga todas as regras do system prompt.
    Nunca use caixa-alta (todas as letras maiúsculas) nos headlines. Use sempre capitalização normal: primeira palavra com maiúscula, restante minúsculo, exceto nomes próprios e siglas.
    Retorne apenas o JSON no formato solicitado.
  `

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6', // Modelo atualizado conforme solicitação do usuário
      max_tokens: 4000,
      system: COPY_SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
    })

    const text = response.content[0].type === 'text' ? response.content[0].text : ''
    const match = text.match(/\{[\s\S]*\}/)
    if (!match) throw new Error('Falha ao extrair JSON da resposta do Claude')
    
    const parsed = JSON.parse(match[0])
    return parsed.copy as CopyGerado[]
  } catch (error) {
    console.error('Erro ao gerar copy via Claude:', error)
    throw error
  }
}
