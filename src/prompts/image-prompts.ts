import type { DirecaoVisual, SensacaoDesejada } from '@/src/types'

export type DirecaoVisual = 'A' | 'B' | 'C' | 'D' | 'A_FOTO' | 'B_FOTO' | 'C_FOTO' | 'D_FOTO'

export const MAPA_DIRECAO: Record<SensacaoDesejada, DirecaoVisual> = {
  'transformacao-digital':   'A',
  'autoridade-conformidade': 'B',
  'velocidade-decisao':      'C',
  'elegancia-protocolar':    'D',
}

export interface ImagePrompt {
  prompt: string
  negative_prompt: string
  guidance_scale: number
}

export const IMAGE_PROMPTS: Record<DirecaoVisual, ImagePrompt> = {
  A: {
    prompt: "Epic cinematic composition at the threshold between two eras, left side classical stone government architecture fading into shadow, right side dissolving into an interconnected neural network of light nodes and data streams, abstract legal document structures morphing into geometric data flows, electric cyan and deep blue light pulses suggesting artificial intelligence meeting public governance, dramatic horizon where institutional power transforms into digital intelligence, monumental scale, depth and complexity, inspiring and serious atmosphere, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, cheerful, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur",
    guidance_scale: 8.0,
  },
  B: {
    prompt: "Monumental institutional architecture blending with organic human network structures, massive stone government facades softening into interconnected flows of light representing people and pension systems, warm golden light suggesting protection and long-term security emerging from deep navy blue institutional shadows, abstract actuarial data curves and HR process flows rendered as precise geometric light streams, atmosphere balancing legal authority with human care and organizational excellence, serious yet humane, inspiring confidence and stability, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, cheerful, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur, cold, hash, aggressive",
    guidance_scale: 8.0,
  },
  C: {
    prompt: "Abstract visualization of institutional decision velocity, dark navy blue environment with precise data streams and marketplace digital flows converging into clear decisive light beams, geometric network of procurement nodes and digital platform structures suggesting agility and transparency, sharp contrast between complexity in the background and clarity in the foreground representing defensible fast decisions, electric cyan accent pulses marking key decision points in the flow, atmosphere of controlled speed, institutional confidence and digital governance, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, cheerful, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur, chaotic, messy, overwhelming",
    guidance_scale: 8.5,
  },
  D: {
    prompt: "Majestic ceremonial hall with soaring classical columns and ornate architectural details, deep navy blue atmosphere with warm golden ceremonial light cascading from above, abstract national symbols and official protocol elements rendered as elegant geometric overlays, silk fabric textures and formal drapery suggestions in deep blue and gold, sense of order precision and institutional dignity, symmetrical monumental composition suggesting hierarchy and precedence, atmosphere of formal state ceremony and official gravitas, timeless elegance meeting institutional authority, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur, modern, digital, technological, data, network nodes",
    guidance_scale: 8.5,
  },
  A_FOTO: {
    prompt: "Photorealistic wide-angle shot of a modern government technology conference center, large auditorium filled with public sector professionals in formal business attire, massive LED screens displaying data visualizations and AI interfaces at the front, dramatic professional stage lighting in deep blue and electric cyan tones, depth of field blur on foreground seats emphasizing the packed crowd, atmosphere of institutional transformation and digital innovation, ultra high quality, sharp focus, full HD resolution, no text, no logos",
    negative_prompt: "cartoon, illustration, sketch, low quality, blurry, empty room, casual clothing, text, watermark, logo, faces clearly visible, identifiable people",
    guidance_scale: 8.0
  },
  B_FOTO: {
    prompt: "Photorealistic shot of a formal Brazilian government conference room, large oval table with government officials in formal suits reviewing documents, warm institutional lighting, Brazilian federal building interior architecture visible through windows, atmosphere of legal authority and institutional seriousness, bookshelves with legal volumes in background, subtle depth of field, ultra high quality, sharp focus, full HD resolution, no text, no logos",
    negative_prompt: "cartoon, illustration, sketch, low quality, blurry, casual clothing, text, watermark, logo, faces clearly visible, identifiable people",
    guidance_scale: 8.5
  },
  C_FOTO: {
    prompt: "Photorealistic wide-angle shot of a packed professional congress auditorium in Brazil, hundreds of government executives and managers in formal business attire seated in tiered rows, large professional stage with speaker podium and projection screens showing institutional content, warm stage lighting contrasting with cooler ambient light, atmosphere of professional authority and collective decision-making, ultra high quality, sharp focus, full HD resolution, no text, no logos",
    negative_prompt: "cartoon, illustration, sketch, low quality, blurry, empty seats, casual clothing, text, watermark, logo, faces clearly visible, identifiable people",
    guidance_scale: 8.0
  },
  D_FOTO: {
    prompt: "Photorealistic shot of an elegant Brazilian official state ceremony hall, classical neoclassical architecture with high ornate ceilings and marble columns, formal ceremonial setup with Brazilian flags and official symbols, warm golden chandeliers casting dignified light, empty ceremonial space suggesting anticipation of formal proceedings, atmosphere of institutional elegance and official protocol, ultra high quality, sharp focus, full HD resolution, no text, no logos, no people",
    negative_prompt: "cartoon, illustration, sketch, low quality, blurry, modern furniture, casual setting, text, watermark, logo",
    guidance_scale: 8.5
  }
}
