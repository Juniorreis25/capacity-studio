import fs from 'fs/promises'
import path from 'path'

export interface StorageAdapter {
  salvar(caminho: string, conteudo: Buffer | string): Promise<string>
  ler(caminho: string): Promise<Buffer>
  listar(prefixo: string): Promise<string[]>
}

export class LocalStorageAdapter implements StorageAdapter {
  private baseDir: string

  constructor(baseDir: string = 'public/output') {
    this.baseDir = path.resolve(process.cwd(), baseDir)
  }

  async salvar(caminho: string, conteudo: Buffer | string): Promise<string> {
    const fullPath = path.join(this.baseDir, caminho)
    await fs.mkdir(path.dirname(fullPath), { recursive: true })
    await fs.writeFile(fullPath, conteudo)
    return fullPath
  }

  async ler(caminho: string): Promise<Buffer> {
    const fullPath = path.join(this.baseDir, caminho)
    return await fs.readFile(fullPath)
  }

  async listar(prefixo: string): Promise<string[]> {
    const dirPath = path.join(this.baseDir, prefixo)
    try {
      const files = await fs.readdir(dirPath)
      return files.map(f => path.join(prefixo, f))
    } catch {
      return []
    }
  }
}

export const fileManager = new LocalStorageAdapter()
