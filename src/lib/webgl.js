let cached

/** Returns true if the browser can create a WebGL context. Result is cached. */
export function isWebGLAvailable() {
  if (cached !== undefined) return cached
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    cached = !!(window.WebGLRenderingContext && gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    cached = false
  }
  return cached
}
