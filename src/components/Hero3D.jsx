// Decorative CSS 3D laptop with floating parts. No images or libraries needed.
export default function Hero3D() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="rig">
        <div className="ring" />
        <div className="laptop">
          <div className="lid">
            <div className="screen">
              <b>GN TECH</b>
              <i /><i /><i />
              <span className="progress"><em /></span>
              <small>Repairing… ✓</small>
            </div>
          </div>
          <div className="deck">
            <div className="keys">
              {Array.from({ length: 48 }, (_, i) => <i key={i} />)}
            </div>
            <div className="pad" />
          </div>
        </div>
        <div className="part part-cpu">CPU</div>
        <div className="part part-ssd">SSD</div>
        <div className="part part-ram">RAM</div>
        <div className="part part-fix">🔧</div>
      </div>
    </div>
  )
}
