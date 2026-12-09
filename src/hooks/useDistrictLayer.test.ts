import { describe, it, expect } from 'vitest'
import { getRiskColor } from './useDistrictLayer'

describe('getRiskColor', () => {
  it('高風險（>= 20）回傳粉紅色', () => {
    expect(getRiskColor(20)).toBe('rgba(255, 120, 168, 0.96)')
    expect(getRiskColor(50)).toBe('rgba(255, 120, 168, 0.96)')
  })

  it('中高風險（>= 7）回傳橘色', () => {
    expect(getRiskColor(7)).toBe('rgba(255, 136, 24, 0.9)')
    expect(getRiskColor(15)).toBe('rgba(255, 136, 24, 0.9)')
  })

  it('中風險（>= 2）回傳黃色', () => {
    expect(getRiskColor(2)).toBe('rgba(255, 170, 0, 0.85)')
    expect(getRiskColor(5)).toBe('rgba(255, 170, 0, 0.85)')
  })

  it('低風險（< 2）回傳綠色', () => {
    expect(getRiskColor(0)).toBe('rgba(0, 255, 65, 0.85)')
    expect(getRiskColor(1)).toBe('rgba(0, 255, 65, 0.85)')
  })
})
