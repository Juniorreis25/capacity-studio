import { Canal } from '../types'

export const CANAIS_DISPONIVEIS: Canal[] = [
  'instagram-feed',
  'instagram-story',
  'whatsapp',
  'email',
  'linkedin'
]

export const DISTRIBUICAO_PADRAO: Record<number, Canal[]> = {
  1: ['instagram-feed'],
  2: ['instagram-feed', 'whatsapp'],
  3: ['instagram-feed', 'whatsapp', 'email'],
  4: ['instagram-feed', 'instagram-story', 'whatsapp', 'email'],
  5: ['instagram-feed', 'instagram-story', 'whatsapp', 'email', 'linkedin'],
}
