import { useState } from 'react'
import './App.css'

const FILETYPES = ['*.docx', '*.html', '*.jpeg', '*.txt']

const FILETYPE_IMG = {
  '*.docx': '/docx.png',
  '*.html': '/html.png',
  '*.jpeg': '/jpeg.png',
  '*.txt':  '/txt.png',
}

const FILETYPE_LABEL = {
  '*.docx': 'Word',
  '*.html': 'HTML',
  '*.jpeg': 'JPEG',
  '*.txt':  'TXT',
}

let nextId = 1

export default function App() {
  const [fajltipus, setFajltipus] = useState('*.jpeg')
  const [darab, setDarab] = useState('2')
  const [mappával, setMappával] = useState(true)
  const [lista, setLista] = useState([])
  const [hoveredId, setHoveredId] = useState(null)

  const hozzáad = () => {
    const db = darab === '1' ? 1 : darab === '2' ? 2 : 3
    const elemek = []
    for (let i = 0; i < db; i++) {
      elemek.push({ id: nextId++, tipus: fajltipus, mappa: false })
    }
    if (mappával) {
      elemek.push({ id: nextId++, tipus: null, mappa: true })
    }
    setLista(prev => [...prev, { id: nextId++, elemek }])
  }

  const töröl = (sorId) => {
    setLista(prev => prev.filter(sor => sor.id !== sorId))
  }

  return (
    <div style={{ width: '90%', margin: '0 auto' }}>
      <div className="urlap">
        <label>
          Fájltípus:{' '}
          <select value={fajltipus} onChange={e => setFajltipus(e.target.value)}>
            {FILETYPES.map(ft => (
              <option key={ft} value={ft}>{ft}</option>
            ))}
          </select>
        </label>

        <label style={{ marginLeft: 16 }}>Darab:</label>
        {['1', '2', '3'].map((v, i) => (
          <label key={v} style={{ marginLeft: 8 }}>
            <input
              type="radio"
              name="darab"
              value={v}
              checked={darab === v}
              onChange={() => setDarab(v)}
            />{' '}
            {['Egy', 'Kettő', 'Három'][i]}
          </label>
        ))}

        <label style={{ marginLeft: 16 }}>
          <input
            type="checkbox"
            checked={mappával}
            onChange={e => setMappával(e.target.checked)}
          />{' '}
          Mappával
        </label>

        <button style={{ marginLeft: 16 }} onClick={hozzáad}>Hozzáad</button>
      </div>

      <div className="lista">
        {lista.map(sor => (
          <div
            key={sor.id}
            className="lista-sor"
            style={{
              background: hoveredId === sor.id ? 'lightgreen' : 'transparent',
            }}
            onMouseEnter={() => setHoveredId(sor.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="sor-elemek">
              {sor.elemek.map(elem => (
                <div key={elem.id} className="fajl-elem">
                  {elem.mappa ? (
                    <img src="/mappa.png" alt="mappa" className="fajl-ikon" />
                  ) : (
                    <>
                      <img src={FILETYPE_IMG[elem.tipus]} alt={elem.tipus} className="fajl-ikon" />
                      <div className="fajl-label">{FILETYPE_LABEL[elem.tipus]}</div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {hoveredId === sor.id && (
              <img
                src="/torol.png"
                alt="töröl"
                className="torol-gomb"
                onClick={() => töröl(sor.id)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
