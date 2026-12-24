import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import path from 'path'

const AKAR = path.resolve(__dirname, '../../..')

// Kerangka situs disalin antar-saudara; warna manifest pernah tertinggal
// milik situs asal. Bilah judul aplikasi terpasang harus sewarna halaman.
describe('manifest.json', () => {
  it('theme_color sama dengan meta theme-color di BaseLayout', () => {
    const manifest = JSON.parse(readFileSync(path.join(AKAR, 'public/manifest.json'), 'utf8'))
    const layout = readFileSync(path.join(AKAR, 'src/layouts/BaseLayout.astro'), 'utf8')
    const meta = layout.match(/name="theme-color" content="(#[0-9a-fA-F]{6})"/)?.[1]
    expect(meta).toBeDefined()
    expect(manifest.theme_color.toLowerCase()).toBe(meta!.toLowerCase())
  })
})
