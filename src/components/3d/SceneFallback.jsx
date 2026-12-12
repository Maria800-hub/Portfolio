/** Pure-CSS gold & silver rings shown when WebGL is unavailable or the scene fails to start. */
export default function SceneFallback() {
  return (
    <div className="rings-fallback" aria-hidden="true">
      <span className="rings-fallback__ring rings-fallback__ring--gold" />
      <span className="rings-fallback__ring rings-fallback__ring--silver" />
      <span className="rings-fallback__ring rings-fallback__ring--thin" />
      <span className="rings-fallback__orb" />
    </div>
  )
}
