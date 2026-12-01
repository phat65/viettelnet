'use client'

import { useId } from 'react'
import type { Region } from '@/lib/format'

const regions = [
  { value: 'metro', label: 'Hà Nội & TP.HCM' },
  { value: 'other', label: 'Các tỉnh khác' },
] as const

export function RegionPicker({ value, onChange }: { value: Region; onChange: (value: Region) => void }) {
  const name = useId()
  return <fieldset className="region-picker"><legend>Khu vực lắp đặt</legend>
    {regions.map((region) => <label key={region.value}>
      <input type="radio" name={name} value={region.value} checked={value === region.value} onChange={() => onChange(region.value)} />{region.label}
    </label>)}
  </fieldset>
}
