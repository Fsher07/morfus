import { Component, lazy, Suspense, type ReactNode } from 'react'
import { useGraphicsSettings } from '../../stores/graphics'

const ArenaView = lazy(() => import('../../rendering/ArenaView'))

class ArenaBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <p className="arena-message" role="status">
          The 3D arena could not open. Check that WebGL2 and hardware acceleration are available, then reload.
        </p>
      )
    }
    return this.props.children
  }
}

export function CombatLab() {
  const { quality, setQuality } = useGraphicsSettings()
  return (
    <>
      <header className="masthead">
        <div className="lab-width masthead-inner">
          <p className="wordmark">Morfus</p>
          <span className="build-label">Local build</span>
        </div>
      </header>
      <main className="lab-width lab-main">
        <div className="lab-heading">
          <h1>Combat Lab</h1>
          <label className="quality-label">
            Render quality
            <select
              value={quality}
              onChange={(event) => setQuality(event.target.value === 'low' ? 'low' : 'standard')}
            >
              <option value="standard">Standard</option>
              <option value="low">Low</option>
            </select>
          </label>
        </div>
        <figure className="arena-frame">
          <div className="arena-viewport">
            <ArenaBoundary>
              <Suspense
                fallback={
                  <p role="status" className="arena-message">
                    Loading arena…
                  </p>
                }
              >
                <ArenaView />
              </Suspense>
            </ArenaBoundary>
          </div>
          <figcaption>
            <span>Training arena</span>
            <span>Fixed side view</span>
          </figcaption>
        </figure>
      </main>
    </>
  )
}
