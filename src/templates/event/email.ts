import { CopyGerado } from '@/src/types'
import { CORES, FORMATOS } from '@/src/constants/brand'

export function templateEmail(copy: CopyGerado, fundoPath: string, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
  const formato = FORMATOS['email']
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
      margin: 0 auto;
      background: #f4f4f4;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .email-container {
      width: 100%;
      background: white;
      max-width: ${formato.width}px;
    }
    .hero {
      width: 100%;
      height: 440px;
      position: relative;
      background-image: url('${fundoPath}');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: white;
    }
    .overlay {
      position: absolute; inset: 0;
      background: rgba(26, 27, 73, 0.7);
      z-index: 1;
    }
    .hero-content {
      position: relative; z-index: 2;
      padding: 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .nome-evento {
      font-weight: 800;
      font-size: 42px;
      line-height: 1;
      color: #FFFFFF;
      margin-bottom: 8px;
    }
    .headline {
      font-weight: 600;
      font-size: 20px;
      color: rgba(255, 255, 255, 0.9);
      max-width: 80%;
    }
    .subtitulo {
      font-weight: 500;
      font-size: 16px;
      color: ${CORES.ciano};
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    .infos {
      margin-top: 15px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .info-line {
      font-weight: 400;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.75);
    }
    .cta-button {
      background: ${CORES.azul};
      color: white;
      text-decoration: none;
      padding: 16px 32px;
      font-weight: 800;
      border-radius: 4px;
      display: inline-block;
      margin-top: 20px;
      text-transform: uppercase;
      font-size: 18px;
    }
    .footer {
      background: ${CORES.azulEscuro};
      color: white;
      padding: 40px;
      text-align: center;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="hero">
      <div style="position: absolute; top: 24px; left: 0; padding: 8px 16px 8px 0; background: rgba(26, 27, 73, 0.45); border-radius: 0 8px 8px 0; z-index: 10; display: flex; align-items: center;">
        <img src="${logoUrl}" alt="Capacity Treinamentos" style="height: 48px; width: auto; margin-left: 24px;">
      </div>
      <div class="overlay"></div>
      <div class="hero-content">
        <h1 class="nome-evento">${nomeEvento}</h1>
        <h2 class="headline">${copy.headline}</h2>
        <h3 class="subtitulo">${copy.subtitulo}</h3>
        
        <div class="infos">
          <div class="info-line">📅 ${d?.datas} · 📍 ${d?.localFormato}</div>
          <div class="info-line">🎤 ${d?.palestrantes || 'Corpo Docente'} · ✅ Certificado</div>
        </div>
        
        <a href="#" class="cta-button">${copy.cta}</a>
      </div>
    </div>
    
    <div class="body-content">
      <p style="font-size: 18px; margin-bottom: 20px;">Olá!</p>
      <p>${copy.legenda.replace(/\n/g, '<br>')}</p>
      <div style="text-align: center;">
        <a href="#" class="cta-button">${copy.cta}</a>
      </div>
    </div>
    
    <div class="footer">
      <p>Capacity Treinamento e Aperfeiçoamento</p>
      <p>(61) 3049-3091 | capacity@capacitytreinamentos.com.br</p>
    </div>
  </div>
</body>
</html>`
}
