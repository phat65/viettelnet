'use client'

import { useCallback, useSyncExternalStore } from 'react'
import type { Region } from '@/lib/format'
import { provinceFromSlug } from '@/lib/provinces'

const eventName = 'package-region-change'
const fallback = new Map<string, string>()
const serverSelection = () => 'metro'

function subscribe(onChange: () => void) {
  window.addEventListener(eventName, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(eventName, onChange)
    window.removeEventListener('storage', onChange)
  }
}

// Keep each package's price selection across navigation/reload without changing its URL.
export function usePackageRegion(slug: string) {
  const key = `viettel:package-region:${slug}`
  const getSnapshot = useCallback(() => {
    let value = fallback.get(key)
    try { value = window.sessionStorage.getItem(key) ?? value } catch { /* Storage may be disabled. */ }
    return value === 'other' || provinceFromSlug(value) ? value! : 'metro'
  }, [key])
  const selection = useSyncExternalStore(subscribe, getSnapshot, serverSelection)
  const province = provinceFromSlug(selection)
  const region: Region = province?.region || (selection === 'other' ? 'other' : 'metro')

  function remember(value: string) {
    const valid = value === 'other' || provinceFromSlug(value) ? value : 'metro'
    fallback.set(key, valid)
    try { window.sessionStorage.setItem(key, valid) } catch { /* In-memory selection still works. */ }
    window.dispatchEvent(new Event(eventName))
  }

  function selectRegion(value: Region) {
    remember(province?.region === value ? province.slug : value)
  }

  return { region, province, selectRegion, remember }
}
