import { describe, expect, it } from 'vitest'
import { periksaBesaran } from '../../../inti/lib/besaran/periksa.js'

describe('terimaDuaTanda (aditif Unit 5, #29 L3)', () => {
  const soal = { nilai: 66.67, satuan: 'cm', toleransiRelatif: 0.02, terimaDuaTanda: true }
  it('menerima jarak positif dan bertanda negatif, dalam satuan lain juga', () => {
    expect(periksaBesaran('66,7 cm', soal, 'id').status).toBe('benar')
    expect(periksaBesaran('-66,7 cm', soal, 'id').status).toBe('benar')
    expect(periksaBesaran('−0.667 m', soal, 'en').status).toBe('benar')
    expect(periksaBesaran('-67 cm', soal, 'id').status).toBe('benar')
  })
  it('tanpa opsi: tanda terbalik tetap ditegur (kompatibel ke belakang)', () => {
    expect(periksaBesaran('-66,7 cm', { nilai: 66.67, satuan: 'cm', toleransiRelatif: 0.02 }, 'id')).toMatchObject({ kode: 'tanda-terbalik' })
  })
  it('nilai lain tetap salah', () => {
    expect(periksaBesaran('1,94 cm', soal, 'id').status).toBe('salah')
  })
})
