# Control Panel OS

A tactile **control-panel design system** for React — the knobs, ruler sliders,
segmented controls, switches, and panel primitives extracted from a real
motion-studio app. Self-contained CSS (no Tailwind required), light + dark out
of the box, and one CSS variable to rebrand.

## Install

```bash
npm install control-panel-os
```

```tsx
import 'control-panel-os/styles.css'
import { Panel, PanelBody, PanelSection, PanelField, Knob, Slider, Segmented, Switch, Button } from 'control-panel-os'
```

## Quick start

```tsx
function Controls() {
  const [duration, setDuration] = useState(10)
  const [style, setStyle] = useState('shadow')
  const [animate, setAnimate] = useState(false)

  return (
    <Panel>
      <PanelBody>
        <PanelSection title="Cards">
          <Segmented
            value={style}
            onChange={setStyle}
            options={[
              { value: 'stroke', label: 'Stroke' },
              { value: 'shadow', label: 'Shadow' },
              { value: 'glass', label: 'Glass' },
            ]}
          />
        </PanelSection>

        <PanelSection title="Timing">
          <PanelField label="Loop duration" value={`${duration}s`} />
          <Knob value={duration} min={3} max={60} onChange={setDuration} unit="s" />
          <PanelField label="Animate loop">
            <Switch checked={animate} onChange={setAnimate} aria-label="Animate loop" />
          </PanelField>
        </PanelSection>
      </PanelBody>
    </Panel>
  )
}
```

## Components

| Component | What it is |
| --- | --- |
| `Panel`, `PanelBody`, `PanelFooter`, `PanelSection`, `PanelField` | The panel shell + titled sections + label/value rows |
| `Knob` | Circular rotary knob with a coloured progress arc — drag / scroll / arrow keys |
| `Slider` | Ruler-style slider: tick marks, filled range, vertical bar thumb |
| `Segmented` | Segmented control with a floating active pill |
| `Switch` | Accessible on/off toggle |
| `Button` | `primary` / `outline` / `ghost` / `secondary`, sizes `default` / `sm`, `icon` |

All controls are keyboard-accessible and expose ARIA roles.

## Theming

Tokens live as CSS variables under `.cpos` (added automatically by `Panel`).
Follows the OS color scheme by default; force it with `data-theme` on any
ancestor:

```html
<div data-theme="dark"> … </div>
```

Rebrand by overriding the accent anywhere above your panels:

```css
:root { --cpos-primary: #705192; --cpos-primary-fg: #fff; }
```

Other tokens: `--cpos-bg`, `--cpos-fg`, `--cpos-muted`, `--cpos-muted-fg`,
`--cpos-card`, `--cpos-border`, `--cpos-input`, `--cpos-ring`, `--cpos-radius`.

## Develop

```bash
npm install
npm run demo:install   # once
npm run demo           # Vite demo at http://localhost:5173 (runs against src)
npm run build          # build the publishable package into dist/
```

The demo imports the library **source** via a Vite alias, so changes show up
instantly without a build step.

## License

MIT
