import { useLayoutEffect, useState } from 'react'

const minute = 60_000
const hour = 60 * minute
const storageKey = 'portfolio-theme-period'
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Jakarta', hour: 'numeric', minute: '2-digit', hour12: true,
})

// Each 12-hour period starts at 6 AM or 6 PM in Surabaya (UTC+7).
function periodAt(now: number) {
  return Math.floor((now + 7 * hour - 6 * hour) / (12 * hour))
}

function savedPeriod() {
  try {
    return localStorage.getItem(storageKey)
  } catch {
    return null
  }
}

export function useTheme() {
  const [now, setNow] = useState(Date.now)
  const [override, setOverride] = useState(savedPeriod)
  const period = periodAt(now)
  const daytime = period % 2 === 0
  const theme = daytime !== (override === String(period)) ? 'light' : 'dark'

  useLayoutEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      const timestamp = Date.now()
      setNow(timestamp)
      timer = window.setTimeout(refresh, minute - timestamp % minute)
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggle() {
    const timestamp = Date.now()
    const current = String(periodAt(timestamp))
    const next = override === current ? null : current
    setNow(timestamp)
    setOverride(next)
    try {
      if (next === null) localStorage.removeItem(storageKey)
      else localStorage.setItem(storageKey, next)
    } catch {
      // The manual choice still works when browser storage is disabled.
    }
  }

  return { theme, toggle, time: clock.format(now) }
}
