import {
  Button,
  Dropzone,
  ImageSlot,
  Knob,
  Panel,
  PanelBody,
  PanelField,
  PanelFooter,
  PanelSection,
  Segmented,
  type SlotImage,
  Slider,
  Stepper,
  Switch,
} from 'control-panel-os'
import { useState } from 'react'

type CardStyle = 'stroke' | 'shadow' | 'glass'
type Flow = 'right' | 'left' | 'down' | 'up'
const PRESETS = [5, 10, 15, 20, 30]

export function Playground() {
  const [duration, setDuration] = useState(10)
  const [gap, setGap] = useState(11)
  const [lift, setLift] = useState(10)
  const [cardStyle, setCardStyle] = useState<CardStyle>('shadow')
  const [flow, setFlow] = useState<Flow>('right')
  const [animate, setAnimate] = useState(false)
  const [parallax, setParallax] = useState(false)

  // media example — object URLs so uploads show a real thumbnail
  const [count, setCount] = useState(3)
  const [slots, setSlots] = useState<(SlotImage | null)[]>([null, null, null])

  const setSlot = (i: number, patch: Partial<SlotImage> | null) =>
    setSlots((prev) => prev.map((s, idx) => (idx === i ? (patch === null ? null : { ...(s ?? { src: '' }), ...patch }) : s)))

  const addFiles = (files: File[]) =>
    setSlots((prev) => {
      const next = [...prev]
      let fi = 0
      for (let i = 0; i < next.length && fi < files.length; i++) {
        if (!next[i]) { next[i] = { src: URL.createObjectURL(files[fi]), name: files[fi].name, caption: '', link: '' }; fi++ }
      }
      return next
    })

  const resize = (n: number) => {
    setCount(n)
    setSlots((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? null))
  }

  return (
    <div className="demo__grid">
      <Panel>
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
              <div style={{ flex: 1 }}>
                <Segmented
                  value={String(duration)}
                  onChange={(v) => setDuration(Number(v))}
                  options={PRESETS.map((p) => ({ value: String(p), label: `${p}s` }))}
                />
              </div>
              <Knob value={duration} min={3} max={60} onChange={setDuration} unit="s" showValue={false} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
              <PanelField label="Animate loop"><Switch checked={animate} onChange={setAnimate} aria-label="Animate loop" /></PanelField>
              <PanelField label="Cursor parallax"><Switch checked={parallax} onChange={setParallax} aria-label="Cursor parallax" /></PanelField>
            </div>
          </PanelSection>

          <PanelSection title="Stack">
            <PanelField label="Stack interval" value={`${gap}%`} />
            <div style={{ marginTop: 8 }}><Slider value={gap} min={4} max={24} onChange={setGap} aria-label="Stack interval" /></div>
            <PanelField label="Hover lift" value={`${lift}%`} style={{ marginTop: 16 }} />
            <div style={{ marginTop: 8 }}><Slider value={lift} min={4} max={30} onChange={setLift} aria-label="Hover lift" /></div>
          </PanelSection>
        </PanelBody>

        <PanelFooter>
          <Button style={{ width: '100%' }} onClick={() => alert('Exported!')}>Export code</Button>
        </PanelFooter>
      </Panel>

      <Panel>
        <PanelBody>
          <PanelSection title="Media">
            <PanelField label="Number of images">
              <Stepper value={count} min={1} max={8} onChange={resize} aria-label="Number of images" />
            </PanelField>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '12px 0' }}>
              {slots.map((img, i) => (
                <ImageSlot
                  key={i}
                  index={i}
                  image={img}
                  onFiles={(files) => setSlot(i, { src: URL.createObjectURL(files[0]), name: files[0].name })}
                  onCaption={(v) => setSlot(i, { caption: v })}
                  onLink={(v) => setSlot(i, { link: v })}
                  onRemove={() => setSlot(i, null)}
                />
              ))}
            </div>
            <Dropzone onFiles={addFiles}>Drop images or click to upload</Dropzone>
          </PanelSection>
        </PanelBody>
      </Panel>
    </div>
  )
}
