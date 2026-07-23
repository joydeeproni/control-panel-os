import { Button, Segmented } from 'control-panel-os'
import { useState } from 'react'
import { Docs } from './Docs'
import { Playground } from './Playground'

type Page = 'playground' | 'docs'

export function App() {
  const [dark, setDark] = useState(false)
  const [page, setPage] = useState<Page>('playground')

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
  }

  return (
    <div className="cpos demo" data-theme={dark ? 'dark' : 'light'}>
      <div className="demo__head">
        <h1 className="demo__title">Control Panel OS</h1>
        <span className="demo__sub">tactile control-panel components for React</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ width: 220 }}>
            <Segmented
              value={page}
              onChange={setPage}
              options={[
                { value: 'playground', label: 'Playground' },
                { value: 'docs', label: 'Documentation' },
              ]}
            />
          </div>
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {dark ? 'Light' : 'Dark'}
          </Button>
        </div>
      </div>

      {page === 'playground' ? <Playground /> : <Docs />}
    </div>
  )
}
