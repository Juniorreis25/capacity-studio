import { CopyGerado } from '@/src/types'
import { CORES, FORMATOS } from '@/src/constants/brand'

export function templateInstagramStory(copy: CopyGerado, fundoPath: string, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
  const formato = FORMATOS['instagram-story']
  const d = dados.tipo === 'evento' ? dados : null
  
  return `<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      width: ${formato.width}px; 
      height: ${formato.height}px; 
      overflow: hidden;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .criativo {
      width: 100%; height: 100%;
      position: relative;
      background-image: url('${fundoPath}');
      background-size: cover;
      background-position: center;
      display: flex;
      flex-direction: column;
      color: white;
      padding: 100px 80px;
    }
    .overlay {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(26, 27, 73, 0.45) 0%, rgba(26, 27, 73, 0.85) 100%);
      z-index: 1;
    }
    .conteudo {
      position: relative; z-index: 2;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      gap: 24px;
    }
    .nome-evento {
      font-weight: 800;
      font-size: 72px;
      line-height: 1;
      color: #FFFFFF;
      margin-bottom: 12px;
    }
    .headline {
      font-weight: 600;
      font-size: 32px;
      line-height: 1.2;
      color: rgba(255, 255, 255, 0.9);
    }
    .subtitulo {
      font-weight: 500;
      font-size: 20px;
      color: ${CORES.ciano};
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .infos {
      margin: 10px 0 20px 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .info-line {
      font-weight: 400;
      font-size: 16px;
      color: rgba(255, 255, 255, 0.75);
    }
    .cta {
      background: ${CORES.azul};
      color: white;
      padding: 24px 48px;
      font-weight: 800;
      font-size: 28px;
      text-transform: uppercase;
      border-radius: 8px;
      display: inline-block;
      text-align: center;
      width: 100%;
    }
  </style>
</head>
<body>
  <div class="criativo">
    <div class="overlay"></div>
    <div style="position: absolute; top: 24px; left: 0; padding: 8px 16px 8px 0; background: rgba(26, 27, 73, 0.45); border-radius: 0 8px 8px 0; z-index: 10; display: flex; align-items: center;">
      <img src="${logoUrl}" alt="Capacity Treinamentos" style="height: 48px; width: auto; margin-left: 24px;">
    </div>
    <div class="conteudo">
      <h1 class="nome-evento">${nomeEvento}</h1>
      <h2 class="headline">${copy.headline}</h2>
      <h3 class="subtitulo">${copy.subtitulo}</h3>
      
      <div class="infos">
        <div class="info-line">📅 ${d?.datas}</div>
        <div class="info-line">📍 ${d?.localFormato}</div>
        <div class="info-line">🎤 ${d?.palestrantes || 'Corpo Docente Capacity'}</div>
      </div>
      
      <div class="cta">${copy.cta}</div>
    </div>
  </div>
</body>
</html>`
}
