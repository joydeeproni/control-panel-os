import {
  Button,
  Dropzone,
  ImageSlot,
  Knob,
  Panel,
  PanelField,
  Segmented,
  Slider,
  Stepper,
  Switch,
  TextInput,
} from 'control-panel-os'
import { type ReactNode, useState } from 'react'

interface Prop {
  name: string
  type: string
  def?: string
  desc: string
}

function DocSection({ name, tagline, props, example }: { name: string; tagline: string; props: Prop[]; example: ReactNode }) {
  return (
    <section className="doc">
      <div className="doc__info">
        <h3 className="doc__name">{name}</h3>
        <p className="doc__tagline">{tagline}</p>
        <table className="doc__props">
          <thead>
            <tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr>
          </thead>
          <tbody>
            {props.map((p) => (
              <tr key={p.name}>
                <td><code>{p.name}</code></td>
                <td><code>{p.type}</code></td>
                <td>{p.def ? <code>{p.def}</code> : '—'}</td>
                <td>{p.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="doc__demo">{example}</div>
    </section>
  )
}

export function Docs() {
  const [knob, setKnob] = useState(12)
  const [slider, setSlider] = useState(40)
  const [seg, setSeg] = useState('shadow')
  const [on, setOn] = useState(true)
  const [count, setCount] = useState(3)
  const [text, setText] = useState('')
  const [slot, setSlot] = useState<{ src: string; name: string; caption: string; link: string } | null>(null)

  return (
    <div className="docs">
      <p className="docs__intro">
        Every control is controlled (value in, <code>onChange</code> out), keyboard-accessible, and
        themed by CSS variables. Import <code>control-panel-os/styles.css</code> once, wrap in
        <code> &lt;Panel&gt;</code> (or any element with class <code>cpos</code>), and set
        <code> data-theme="light|dark"</code> to switch themes.
      </p>

      <DocSection
        name="Knob"
        tagline="Circular rotary control with a coloured progress arc. Drag up/down, scroll, or arrow keys."
        props={[
          { name: 'value', type: 'number', desc: 'Current value (controlled).' },
          { name: 'onChange', type: '(v: number) => void', desc: 'Fires on drag / wheel / keys.' },
          { name: 'min / max', type: 'number', def: '0 / 100', desc: 'Range.' },
          { name: 'step', type: 'number', def: '1', desc: 'Snap increment.' },
          { name: 'unit', type: 'string', def: "''", desc: 'Suffix on the readout.' },
          { name: 'size', type: 'number', def: '46', desc: 'Diameter in px.' },
          { name: 'showValue', type: 'boolean', def: 'true', desc: 'Value label above the dial.' },
        ]}
        example={<Knob value={knob} min={3} max={60} onChange={setKnob} unit="s" />}
      />

      <DocSection
        name="Slider"
        tagline="Ruler-style slider: tick marks, a filled range, and a vertical bar thumb. Drag or arrow keys."
        props={[
          { name: 'value', type: 'number', desc: 'Current value (controlled).' },
          { name: 'onChange', type: '(v: number) => void', desc: 'Fires while dragging.' },
          { name: 'min / max', type: 'number', def: '0 / 100', desc: 'Range.' },
          { name: 'step', type: 'number', def: '1', desc: 'Snap increment.' },
          { name: 'disabled', type: 'boolean', def: 'false', desc: 'Non-interactive + dimmed.' },
        ]}
        example={<div style={{ width: 220 }}><Slider value={slider} onChange={setSlider} /></div>}
      />

      <DocSection
        name="Segmented"
        tagline="Segmented control with a floating active pill. One choice from a small set."
        props={[
          { name: 'value', type: 'T', desc: 'Selected option value.' },
          { name: 'options', type: '{ value: T; label: ReactNode }[]', desc: 'Choices.' },
          { name: 'onChange', type: '(v: T) => void', desc: 'Fires on select.' },
        ]}
        example={
          <div style={{ width: 220 }}>
            <Segmented
              value={seg}
              onChange={setSeg}
              options={[
                { value: 'stroke', label: 'Stroke' },
                { value: 'shadow', label: 'Shadow' },
                { value: 'glass', label: 'Glass' },
              ]}
            />
          </div>
        }
      />

      <DocSection
        name="Switch"
        tagline="Accessible on/off toggle (role=switch)."
        props={[
          { name: 'checked', type: 'boolean', desc: 'On/off state.' },
          { name: 'onChange', type: '(checked: boolean) => void', desc: 'Fires on toggle.' },
          { name: 'disabled', type: 'boolean', def: 'false', desc: 'Non-interactive.' },
        ]}
        example={<Switch checked={on} onChange={setOn} aria-label="Example" />}
      />

      <DocSection
        name="Button"
        tagline="Primary / outline / ghost / secondary, sizes default & sm, plus an icon shape."
        props={[
          { name: 'variant', type: "'primary' | 'outline' | 'ghost' | 'secondary'", def: "'primary'", desc: 'Visual style.' },
          { name: 'size', type: "'default' | 'sm'", def: "'default'", desc: 'Height + padding.' },
          { name: 'icon', type: 'boolean', def: 'false', desc: 'Square icon button.' },
          { name: '…button', type: 'ButtonHTMLAttributes', desc: 'onClick, disabled, etc.' },
        ]}
        example={
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="secondary">Secondary</Button>
          </div>
        }
      />

      <DocSection
        name="TextInput"
        tagline="Styled text field. Controlled string; monospace and small variants for hex/URLs/ids."
        props={[
          { name: 'value', type: 'string', desc: 'Controlled value.' },
          { name: 'onChange', type: '(v: string) => void', desc: 'Fires on input.' },
          { name: 'mono', type: 'boolean', def: 'false', desc: 'Monospace font.' },
          { name: 'small', type: 'boolean', def: 'false', desc: 'Compact height.' },
          { name: '…input', type: 'InputHTMLAttributes', desc: 'placeholder, type, disabled, etc.' },
        ]}
        example={<div style={{ width: 220 }}><TextInput value={text} onChange={setText} placeholder="Type here…" /></div>}
      />

      <DocSection
        name="Stepper"
        tagline="−/value/+ numeric stepper with clamping and an optional value formatter."
        props={[
          { name: 'value', type: 'number', desc: 'Current value.' },
          { name: 'onChange', type: '(v: number) => void', desc: 'Fires on ±.' },
          { name: 'min / max', type: 'number', def: '±∞', desc: 'Bounds (buttons disable at edges).' },
          { name: 'step', type: 'number', def: '1', desc: 'Increment.' },
          { name: 'format', type: '(v) => string', desc: 'Custom display, e.g. v => `${v}s`.' },
        ]}
        example={<Stepper value={count} min={1} max={8} onChange={setCount} />}
      />

      <DocSection
        name="Dropzone"
        tagline="Click-to-pick or drag-and-drop file upload area."
        props={[
          { name: 'onFiles', type: '(files: File[]) => void', desc: 'Fires with dropped/picked files.' },
          { name: 'accept', type: 'string', def: "'image/*'", desc: 'File input accept filter.' },
          { name: 'multiple', type: 'boolean', def: 'true', desc: 'Allow multiple files.' },
          { name: 'children', type: 'ReactNode', desc: 'Custom label content.' },
        ]}
        example={<div style={{ width: 240 }}><Dropzone onFiles={(f) => alert(`${f.length} file(s)`)} /></div>}
      />

      <DocSection
        name="ImageSlot"
        tagline="A media slot: empty drop target, or a filled card with thumbnail + caption/link fields and crop/remove."
        props={[
          { name: 'index', type: 'number', desc: 'Zero-based; shown as "Slot N".' },
          { name: 'image', type: 'SlotImage | null', desc: '{ src, name?, caption?, link? } or null (empty).' },
          { name: 'onFiles', type: '(files: File[]) => void', desc: 'Drop onto the slot.' },
          { name: 'onCaption / onLink', type: '(v: string) => void', desc: 'Field edits (when filled).' },
          { name: 'onCrop / onRemove', type: '() => void', desc: 'Action buttons (when filled).' },
          { name: 'showCaption / showLink', type: 'boolean', def: 'true', desc: 'Toggle the fields.' },
        ]}
        example={
          <div style={{ width: 240 }}>
            <ImageSlot
              index={0}
              image={slot}
              onFiles={(f) => setSlot({ src: URL.createObjectURL(f[0]), name: f[0].name, caption: '', link: '' })}
              onCaption={(v) => setSlot((s) => (s ? { ...s, caption: v } : s))}
              onLink={(v) => setSlot((s) => (s ? { ...s, link: v } : s))}
              onRemove={() => setSlot(null)}
            />
          </div>
        }
      />

      <DocSection
        name="Panel / PanelBody / PanelFooter / PanelSection / PanelField"
        tagline="The panel shell + auto-divided sections + label/value rows. Panel adds the cpos token scope."
        props={[
          { name: 'Panel', type: 'div', desc: 'Root surface; adds class cpos so tokens apply.' },
          { name: 'PanelBody', type: 'div', desc: 'Scrollable stack; hairline dividers between children.' },
          { name: 'PanelFooter', type: 'div', desc: 'Footer region for a primary action.' },
          { name: 'PanelSection', type: '{ title? }', desc: 'Titled block of controls.' },
          { name: 'PanelField', type: '{ label?, value? }', desc: 'Label left, value/control right.' },
        ]}
        example={
          <Panel style={{ width: 240 }}>
            <PanelField label="Example" value="42%" style={{ padding: 16 }} />
          </Panel>
        }
      />
    </div>
  )
}
