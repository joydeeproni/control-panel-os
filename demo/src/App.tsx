import {
  Button,
  Knob,
  Panel,
  PanelBody,
  PanelField,
  PanelFooter,
  PanelSection,
  Segmented,
  Slider,
  Switch,
} from 'control-panel-os'
import { useState } from 'react'

type CardStyle = 'stroke' | 'shadow' | 'glass'
type Flow = 'right' | 'left' | 'down' | 'up'

export function App() {
  const [dark, setDark] = useState(false)
  const [duration, setDuration] = useState(10)
  const [gap, setGap] = useState(11)
  const [lift, setLift] = useState(10)
  const [cardStyle, setCardStyle] = useState<CardStyle>('shadow')
  const [flow, setFlow] = useState<Flow>('right')
  const [animate, setAnimate] = useState(false)
  const [parallax, setParallax] = useState(false)

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
  }

  const PRESETS = [5, 10, 15, 20, 30]

  return (
    <div className="demo" data-theme={dark ? 'dark' : 'light'}>
      <div className="demo__head">
        <h1 className="demo__title">Control Panel OS</h1>
        <span className="demo__sub">tactile control-panel components for React</span>
        {/* the Panel wrapper carries the theme tokens; wrap the toggle too */}
        <Panel style={{ width: 'auto', border: 'none', background: 'transparent' }}>
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {dark ? 'Light' : 'Dark'} theme
          </Button>
        </Panel>
      </div>

      <div className="demo__grid">
        <Panel data-theme={dark ? 'dark' : 'light'}>
          <PanelBody>
            <PanelSection title="Cards">
              <div style={{ marginBottom: 16 }}>
                <Segmented
                  value={cardStyle}
                  onChange={setCardStyle}
                  options={[
                    { value: 'stroke', label: 'Stroke' },
                    { value: 'shadow', label: 'Shadow' },
                    { value: 'glass', label: 'Glass' },
                  ]}
                />
              </div>
              <Segmented
                value={flow}
                onChange={setFlow}
                options={[
                  { value: 'right', label: 'Right' },
                  { value: 'left', label: 'Left' },
                  { value: 'down', label: 'Down' },
                  { value: 'up', label: 'Up' },
                ]}
              />
            </PanelSection>

            <PanelSection title="Timing">
              <PanelField label="Loop duration" value={`${duration}s`} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <Segmented
                  value={String(duration) as string}
                  onChange={(v) => setDuration(Number(v))}
                  options={PRESETS.map((p) => ({ value: String(p), label: `${p}s` }))}
                  className="cpos-segmented"
                />
                <Knob value={duration} min={3} max={60} step={1} onChange={setDuration} unit="s" showValue={false} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                <PanelField label="Animate loop">
                  <Switch checked={animate} onChange={setAnimate} aria-label="Animate loop" />
                </PanelField>
                <PanelField label="Cursor parallax">
                  <Switch checked={parallax} onChange={setParallax} aria-label="Cursor parallax" />
                </PanelField>
              </div>
            </PanelSection>

            <PanelSection title="Stack">
              <PanelField label="Stack interval" value={`${gap}%`} />
              <div style={{ marginTop: 8 }}>
                <Slider value={gap} min={4} max={24} step={1} onChange={setGap} aria-label="Stack interval" />
              </div>
              <PanelField label="Hover lift" value={`${lift}%`} style={{ marginTop: 16 }} />
              <div style={{ marginTop: 8 }}>
                <Slider value={lift} min={4} max={30} step={1} onChange={setLift} aria-label="Hover lift" />
              </div>
            </PanelSection>
          </PanelBody>

          <PanelFooter>
            <Button style={{ width: '100%' }} onClick={() => alert('Exported!')}>
              Export code
            </Button>
          </PanelFooter>
        </Panel>
      </div>
    </div>
  )
}
