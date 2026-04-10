import type { Canal, Angulo, PlanoAngulo, ConfiguracaoSaida } from '@/src/types'
import { FORMATOS } from '@/src/constants/brand'

const DISTRIBUICAO_PADRAO: Record<number, Canal[]> = {
  1: ['instagram-feed'],
  2: ['instagram-feed', 'whatsapp'],
  3: ['instagram-feed', 'whatsapp', 'email'],
  4: ['instagram-feed', 'instagram-story', 'whatsapp', 'email'],
  5: ['instagram-feed', 'instagram-story', 'whatsapp', 'email', 'linkedin'],
}

const ANGULOS_SEQUENCIA: Angulo[] = [
  'prevencao', 'atualizacao', 'urgencia',
  'beneficio-direto', 'institucional', 'autoridade'
]

export function planejarAngulos(
  config: ConfiguracaoSaida,
  temPalestrante: boolean
): PlanoAngulo[] {
  const { quantidadeCriativos, canais } = config

  // Determinar canais
  let canaisSelecionados: Canal[]
  if (canais === 'automatico') {
    const base = DISTRIBUICAO_PADRAO[Math.min(quantidadeCriativos, 5)] ||
                 DISTRIBUICAO_PADRAO[5]
    // Para N > 5, repetir ciclo
    canaisSelecionados = Array.from(
      { length: quantidadeCriativos },
      (_, i) => base[i % base.length]
    )
  } else {
    canaisSelecionados = Array.from(
      { length: quantidadeCriativos },
      (_, i) => canais[i % canais.length]
    )
  }

  // Distribuir ângulos — nunca repetir antes de esgotar os disponíveis
  // Ângulo "autoridade" só usar se houver palestrante informado
  const angulosDisponiveis = temPalestrante
    ? ANGULOS_SEQUENCIA
    : ANGULOS_SEQUENCIA.filter(a => a !== 'autoridade')

  return canaisSelecionados.map((canal, index) => ({
    criativo: index + 1,
    canal,
    angulo: angulosDisponiveis[index % angulosDisponiveis.length],
    formato: FORMATOS[canal],
  }))
}
