import { useState } from 'react';

// [CLAVE EXPOSICIÓN] Importación de componentes React.
// Observa que TODOS los componentes propios empiezan por MAYÚSCULA.
// Si empezaran por minúscula, JSX los interpretaría como etiquetas HTML nativas.
import SintaxisYFragmentos from './components/01_SintaxisYFragmentos.jsx';
import ExpresionesYEstilos from './components/02_ExpresionesYEstilos.jsx';
import RenderizadoCondicional from './components/03_RenderizadoCondicional.jsx';
import ListasYKeys from './components/04_ListasYKeys.jsx';
import EventosYSeguridadXSS from './components/05_EventosYSeguridadXSS.jsx';
import DemoIntegradora from './components/06_DemoIntegradora.jsx';

const SECCIONES = [
  {
    id: '01',
    titulo: '1. Sintaxis y Fragmentos',
    componente: SintaxisYFragmentos,
    icono: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    id: '02',
    titulo: '2. Expresiones y Estilos',
    componente: ExpresionesYEstilos,
    icono: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="10" y2="10" />
        <line x1="14" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="10" y2="14" />
        <line x1="14" y1="14" x2="16" y2="14" />
        <line x1="8" y1="18" x2="16" y2="18" />
      </svg>
    )
  },
  {
    id: '03',
    titulo: '3. Condicionales (y el 0)',
    componente: RenderizadoCondicional,
    icono: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    )
  },
  {
    id: '04',
    titulo: '4. Listas y Keys',
    componente: ListasYKeys,
    icono: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    )
  },
  {
    id: '05',
    titulo: '5. Eventos y XSS',
    componente: EventosYSeguridadXSS,
    icono: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    )
  },
  {
    id: '06',
    titulo: '6. Demo Integradora',
    componente: DemoIntegradora,
    icono: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    )
  }
];

export default function App() {
  const [activa, setActiva] = useState('01');
  const [modoOscuro, setModoOscuro] = useState(true);

  // Localizamos dinámicamente el componente a renderizar según la pestaña activa
  const seccionActual = SECCIONES.find((sec) => sec.id === activa);
  const ComponenteActivo = seccionActual.componente;

  return (
    <div className={`app-container ${modoOscuro ? 'theme-dark' : 'theme-light'}`}>
      <div className="layout">
        <header className="header">
          <div>
            <h1>M10.2. JSX (JavaScript XML) con React</h1>
            <p>Demostración interactiva para exposición en clase · Abre los archivos de src/components/ en VS Code</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span className="pill">React 18 + Vite</span>
            <button
              type="button"
              className="btn btn-theme-toggle"
              onClick={() => setModoOscuro((prev) => !prev)}
            >
              {modoOscuro ? 'Modo Claro' : 'Modo Oscuro'}
            </button>
          </div>
        </header>

        <div className="bento-workspace">
          {/* Panel lateral izquierdo con iconos generados dinámicamente con .map() y key única */}
          <aside className="sidebar" aria-label="Temas de JSX">
            <nav className="sidebar-nav">
              {SECCIONES.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  className={`sidebar-btn ${activa === sec.id ? 'active' : ''}`}
                  onClick={() => setActiva(sec.id)}
                >
                  <span className="sidebar-icon">{sec.icono}</span>
                  <span className="sidebar-label">{sec.titulo}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Renderizamos el componente seleccionado */}
          <main className="main-content">
            <ComponenteActivo />
          </main>
        </div>
      </div>
    </div>
  );
}
