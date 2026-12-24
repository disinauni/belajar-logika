import { describe, expect, it } from 'vitest'
import { periksaBesaran, type SoalBesaran } from '../../../inti/lib/besaran/periksa.js'
import { pesanVonis } from '../../../inti/lib/besaran/pesan.js'

const fokus: SoalBesaran = { nilai: 20, satuan: 'cm' }

describe('periksaBesaran', () => {
  it('benar dalam satuan soal dan setelah konversi', () => {
    expect(periksaBesaran('20 cm', fokus, 'id').status).toBe('benar')
    expect(periksaBesaran('0,2 m', fokus, 'id').status).toBe('benar')
    expect(periksaBesaran('200 mm', fokus, 'id').status).toBe('benar')
    expect(periksaBesaran('0.2 m', fokus, 'en').status).toBe('benar')
  })

  it('angka tanpa satuan → satuan-hilang (bukan "satuan 0")', () => {
    expect(periksaBesaran('20', fokus, 'id')).toMatchObject({ status: 'salah', kode: 'satuan-hilang' })
  })

  it('jawaban tak bersatuan (indeks bias) bisa dimasukkan', () => {
    const n: SoalBesaran = { nilai: 1.33, satuan: '' }
    expect(periksaBesaran('1,33', n, 'id').status).toBe('benar')
    expect(periksaBesaran('1.33', n, 'en').status).toBe('benar')
    expect(periksaBesaran('1,33 m/s', n, 'id')).toMatchObject({ kode: 'satuan-tidak-perlu' })
    expect(periksaBesaran('2 x', { nilai: 2, satuan: '' }, 'id').status).toBe('benar')
  })

  it('1.000 ambigu → klarifikasi dengan dua pilihan yang bisa diperiksa ulang', () => {
    const v = periksaBesaran('1.000 mm', { nilai: 1, satuan: 'm' }, 'id')
    expect(v).toEqual({ status: 'klarifikasi', kode: 'klarifikasi-ribuan', pilihan: ['1.000 mm', '1 mm'] })
    if (v.status !== 'klarifikasi') throw new Error()
    expect(periksaBesaran(v.pilihan[0] ?? '', { nilai: 1, satuan: 'm' }, 'id').status).toBe('klarifikasi')
  })

  it('huruf besar yang salah → klarifikasi', () => {
    expect(periksaBesaran('20 CM', fokus, 'id')).toEqual({ status: 'klarifikasi', kode: 'klarifikasi-huruf', pilihan: ['20 cm'] })
  })

  it('beda besaran', () => {
    expect(periksaBesaran('20 s', fokus, 'id')).toMatchObject({ kode: 'beda-besaran' })
  })

  it('mode ketat: derajat, bukan radian', () => {
    const sudut: SoalBesaran = { nilai: 30, satuan: '°', modeSatuan: 'ketat', satuanDiterima: ['°', 'derajat'] }
    expect(periksaBesaran('30°', sudut, 'id').status).toBe('benar')
    expect(periksaBesaran('30 derajat', sudut, 'id').status).toBe('benar')
    expect(periksaBesaran('0,5236 rad', sudut, 'id')).toMatchObject({ kode: 'satuan-ejaan-ketat' })
  })

  it('pembulatan yang benar diterima walau di luar 1%', () => {
    // kunci 0,01234 m; pelajar 0,012 m (galat 2,8%) tapi pembulatannya benar.
    expect(periksaBesaran('0,012 m', { nilai: 0.01234, satuan: 'm' }, 'id').status).toBe('benar')
    expect(periksaBesaran('0,01 m', { nilai: 0.01234, satuan: 'm' }, 'id')).toMatchObject({ kode: 'terlalu-dibulatkan' })
  })

  it('jebakan khusus menang atas pesan generik', () => {
    const soal: SoalBesaran = {
      nilai: 30,
      satuan: '°',
      jebakan: [{ nilai: 60, miskonsepsi: 'mis.sudut-dari-permukaan', pesan: 'Sudut diukur dari normal, bukan dari permukaan cermin.' }],
    }
    const v = periksaBesaran('60°', soal, 'id')
    expect(v).toMatchObject({ kode: 'jebakan', miskonsepsi: 'mis.sudut-dari-permukaan' })
    expect(pesanVonis(v, 'id')).toContain('normal')
  })

  it('detektor rasio: konversi cm↔m, tanda, faktor dua, dekat', () => {
    expect(periksaBesaran('2000 cm', fokus, 'id')).toMatchObject({ kode: 'rasio-10^k', param: { k: 2 } })
    expect(periksaBesaran('-20 cm', fokus, 'id')).toMatchObject({ kode: 'tanda-terbalik' })
    expect(periksaBesaran('40 cm', fokus, 'id')).toMatchObject({ kode: 'faktor-dua' })
    expect(periksaBesaran('20,8 cm', fokus, 'id')).toMatchObject({ kode: 'dekat' })
    expect(periksaBesaran('33 cm', fokus, 'id')).toMatchObject({ kode: 'nilai-meleset' })
  })

  it('kunci nol memakai toleransi mutlak bawaan', () => {
    expect(periksaBesaran('0 cm', { nilai: 0, satuan: 'cm' }, 'id').status).toBe('benar')
  })

  it('dioptri: −2,5 D', () => {
    expect(periksaBesaran('-2,5 D', { nilai: -2.5, satuan: 'D' }, 'id').status).toBe('benar')
    expect(periksaBesaran('−2.5 dioptri', { nilai: -2.5, satuan: 'D' }, 'en').status).toBe('benar')
  })

  it('setiap kode punya kalimat ID dan EN yang berbeda', () => {
    const v = periksaBesaran('20', fokus, 'id')
    expect(pesanVonis(v, 'id')).not.toBe(pesanVonis(v, 'en'))
  })
})

describe('pesanBenar & pesanKode (aditif Unit 4)', () => {
  const soal: SoalBesaran = {
    nilai: 2.5,
    satuan: 'D',
    toleransiMutlak: 0.05,
    pesanBenar: 'Jadi f = 0,40 m.',
    pesanKode: { 'beda-besaran': 'Satuanmu panjang. Kekuatan lensa diukur dalam per-meter (D).' },
    jebakan: [{ nilai: 0.025, miskonsepsi: 'mis.P-dengan-cm', pesan: 'Kamu memakai f dalam cm.' }],
  }
  it('benar membawa pesan tambahan, tetap berstatus benar', () => {
    const v = periksaBesaran('2,5 D', soal, 'id')
    expect(v.status).toBe('benar')
    expect(pesanVonis(v, 'id')).toBe('Tepat! Jadi f = 0,40 m.')
  })
  it('pesan per kode menggantikan kalimat umum; jebakan tetap menang', () => {
    const v = periksaBesaran('40 cm', soal, 'id')
    expect(v.status === 'salah' && v.kode).toBe('beda-besaran')
    expect(pesanVonis(v, 'id')).toBe('Satuanmu panjang. Kekuatan lensa diukur dalam per-meter (D).')
    expect(pesanVonis(periksaBesaran('0,025 D', soal, 'id'), 'id')).toBe('Kamu memakai f dalam cm.')
  })
  it('tanpa field baru, perilaku lama tidak berubah', () => {
    expect(pesanVonis(periksaBesaran('2,5 D', { nilai: 2.5, satuan: 'D' }, 'id'), 'id')).toBe('Tepat!')
  })
})
