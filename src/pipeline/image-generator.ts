import { DirecaoVisual, SensacaoDesejada, EstiloImagem } from '../types'
import { IMAGE_PROMPTS, MAPA_DIRECAO } from '../prompts/image-prompts'

export async function gerarImagemFundo(
  sensacao: SensacaoDesejada,
  slug: string,
  promptSuggestion?: string,
  estiloManual?: EstiloImagem,
  elementosGraficos?: string[]
): Promise<Buffer> {
  let direcao = MAPA_DIRECAO[sensacao] as DirecaoVisual
  
  const termosFoto = ['foto', 'fotografia', 'plateia', 'auditório', 'pessoas']
  const autoFoto = elementosGraficos?.some(el => 
    termosFoto.some(termo => el.toLowerCase().includes(termo))
  )

  if (estiloManual === 'fotorrealista' || autoFoto) {
    direcao = `${direcao}_FOTO` as DirecaoVisual
  }

  const config = IMAGE_PROMPTS[direcao]

  let promptFinal = config.prompt
  let negativePromptFinal = config.negative_prompt
  
  if (promptSuggestion) {
    promptFinal += ` ${promptSuggestion}`
    negativePromptFinal += `, UI elements, cards, icons, buttons, grid layout, interface components, website elements, text overlays, infographics, diagrams, charts, badges, pills`
  }

  // NOTA: No momento, a API pública do Gemini via SDK @google/generative-ai 
  // foca em modelos text/multimodal (Gemini Pro/Flash).
  // A geração de imagens (Imagen 3) muitas vezes exige Vertex AI ou 
  // endpoints específicos da Google Cloud.
  
  // Para este MVP, implementamos a chamada via fetch ao endpoint que a API Key permite,
  // ou simulamos se não houver acesso direto.
  
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) throw new Error('GEMINI_API_KEY não configurada')

    // Exemplo de chamada ao Imagen 3 (ajustar conforme documentação atualizada da Google AI Studio)
    // Se a API ainda não estiver disponível via SDK simples, retornamos um erro claro
    // ou usamos um placeholder de alta qualidade para não travar o pipeline no teste.
    
    // placeholder local para desenvolvimento se falhar
    // return fs.readFileSync('public/placeholders/fundo-A.png')

    console.log(`Solicitando geração de imagem para direção ${direcao} via Imagen 4.0...`)
    
    // Chamada ao Imagen 4.0 via Generative Language API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt: promptFinal }],
        parameters: { 
          sampleCount: 1,
          negativePrompt: negativePromptFinal
        }
      })
    })

    const data = await response.json()
    if (!response.ok) throw new Error(data.error?.message || 'Erro na API Imagen')

    const base64Image = data.predictions?.[0]?.bytesBase64Encoded
    if (!base64Image) throw new Error('Nenhuma imagem retornada pela API')

    return Buffer.from(base64Image, 'base64')

  } catch (error) {
    console.error('Erro na geração de imagem Gemini:', error)
    // Fallback: cor sólida se falhar
    const canvas = Buffer.from('') // Placeholder
    throw error
  }
}
