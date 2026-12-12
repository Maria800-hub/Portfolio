import { useSyncExternalStore } from 'react'

const KEY = 'theme'
const listeners = new Set()

const read = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

/** Current theme ('light' | 'dark'), kept in <html data-theme>. Re-renders on change. */
export function useTheme() {
  return useSyncExternalStore(subscribe, read, () => 'light')
}

export function setTheme(next) {
  const root = document.documentElement
  // brief class so colours cross-fade; removed again so it never affects normal hover transitions
  root.classList.add('theme-anim')
  root.dataset.theme = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* storage unavailable — theme just won't persist */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#060608' : '#FAF9F6')
  listeners.forEach((cb) => cb())
  window.setTimeout(() => root.classList.remove('theme-anim'), 500)
}

export const toggleTheme = () => setTheme(read() === 'dark' ? 'light' : 'dark')
