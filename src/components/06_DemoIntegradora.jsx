import { useState, useEffect } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes (<ResumenKPIs />)
// - Persistencia en localStorage (Ticket 10)
// ============================================================================

const STORAGE_KEY = 'm10_2_expedientes_dam2';

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod, idx) => (
            <span key={`${alumno.id}-${mod}-${idx}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  // Ticket 08.1 & Ticket 10.1: Estado gestionado con useState y cargado desde localStorage al iniciar
  const [expedientes, setExpedientes] = useState(() => {
    try {
      const datosGuardados = localStorage.getItem(STORAGE_KEY);
      if (datosGuardados) {
        const parseados = JSON.parse(datosGuardados);
        if (Array.isArray(parseados)) return parseados;
      }
    } catch {
      // Si ocurre algún error leyendo localStorage, se usan los iniciales
    }
    return EXPEDIENTES_INICIALES;
  });

  // Ticket 10.1: Guardar automáticamente la lista de expedientes en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expedientes));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [expedientes]);

  const [soloAprobados, setSoloAprobados] = useState(false);
  const [busquedaNombre, setBusquedaNombre] = useState('');
  const [orden, setOrden] = useState('nota-desc');
  const [seleccionado, setSeleccionado] = useState(null);

  // Ticket 08.2: Estados del formulario controlado (Nombre completo, Nota 0-10, Módulos separados por comas)
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevaNota, setNuevaNota] = useState('');
  const [nuevosModulos, setNuevosModulos] = useState('');
  const [errorFormulario, setErrorFormulario] = useState('');

  // Ticket 08.3: Añadir el nuevo expediente con id único y limpiar los campos
  const agregarExpediente = (e) => {
    e.preventDefault();
    const nombreLimpio = nuevoNombre.trim();
    const notaNumerica = Number(nuevaNota);

    if (!nombreLimpio) {
      setErrorFormulario('El nombre completo es obligatorio.');
      return;
    }

    if (nuevaNota === '' || Number.isNaN(notaNumerica) || notaNumerica < 0 || notaNumerica > 10) {
      setErrorFormulario('La nota debe ser un número entre 0 y 10.');
      return;
    }

    const modulosArray = nuevosModulos
      .split(',')
      .map((m) => m.trim().toUpperCase())
      .filter(Boolean);

    const nuevoAlumno = {
      id: Date.now(),
      nombre: nombreLimpio,
      nota: Math.round(notaNumerica * 100) / 100,
      modulos: modulosArray
    };

    setExpedientes((prev) => [...prev, nuevoAlumno]);
    setNuevoNombre('');
    setNuevaNota('');
    setNuevosModulos('');
    setErrorFormulario('');
  };

  // Ticket 10.2: Botón "Restablecer datos iniciales" que borra la clave de localStorage y recupera los 3 expedientes originales
  const restablecerDatosIniciales = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar errores de localStorage
    }
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
  };

  // Ticket 07.1 & 07.2: Filtrado por nombre (combinable con "Solo aprobados") y ordenación
  const termino = busquedaNombre.trim().toLowerCase();

  const listaFiltrada = expedientes
    .filter((a) => (soloAprobados ? a.nota >= 5 : true))
    .filter((a) => a.nombre.toLowerCase().includes(termino))
    .slice()
    .sort((a, b) => {
      if (orden === 'nota-desc') return b.nota - a.nota;
      if (orden === 'nota-asc') return a.nota - b.nota;
      if (orden === 'nombre-az') return a.nombre.localeCompare(b.nombre, 'es');
      return 0;
    });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        {/* Ticket 09: Componente reutilizable de Cuadro de Mando (KPIs) actualizado dinámicamente */}
        <ResumenKPIs alumnos={listaFiltrada} />

        {/* Ticket 08.2: Formulario controlado para dar de alta nuevos alumnos */}
        <form
          onSubmit={agregarExpediente}
          className="box"
          style={{ marginBottom: '1rem' }}
        >
          <h3 style={{ marginTop: 0 }}>Alta de Nuevo Expediente</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '0.85rem'
            }}
          >
            <div>
              <label htmlFor="nuevo-nombre">Nombre completo *:</label>
              <input
                id="nuevo-nombre"
                type="text"
                className="input"
                placeholder="Ej.: Carlos Mendoza"
                required
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="nueva-nota">Nota (0 a 10) *:</label>
              <input
                id="nueva-nota"
                type="number"
                min="0"
                max="10"
                step="0.1"
                className="input"
                placeholder="Ej.: 7.5"
                required
                value={nuevaNota}
                onChange={(e) => setNuevaNota(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="nuevos-modulos">Módulos (separados por comas):</label>
              <input
                id="nuevos-modulos"
                type="text"
                className="input"
                placeholder="Ej.: DI, PSP, AD"
                value={nuevosModulos}
                onChange={(e) => setNuevosModulos(e.target.value)}
              />
            </div>
          </div>

          {errorFormulario && (
            <p role="alert" style={{ color: '#ef4444', marginTop: '0.6rem', fontWeight: 600 }}>
              ⚠️ {errorFormulario}
            </p>
          )}

          <div className="btn-row">
            <button type="submit" className="btn">
              Añadir expediente
            </button>
            {/* Ticket 10.2: Botón "Restablecer datos iniciales" */}
            <button
              type="button"
              className="btn btn-danger"
              onClick={restablecerDatosIniciales}
            >
              Restablecer datos iniciales
            </button>
          </div>
        </form>

        {/* Ticket 07: Buscador por nombre, selector de ordenación y filtro de aprobados */}
        <div
          className="box"
          style={{
            marginBottom: '1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.85rem',
            alignItems: 'end'
          }}
        >
          <div>
            <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
            <input
              id="buscar-expediente"
              type="search"
              className="input"
              placeholder="Ej.: Lucía, Marcos..."
              value={busquedaNombre}
              onChange={(e) => setBusquedaNombre(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="ordenar-expedientes">Ordenar por:</label>
            <select
              id="ordenar-expedientes"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nota-desc">Nota (mayor a menor)</option>
              <option value="nota-asc">Nota (menor a mayor)</option>
              <option value="nombre-az">Nombre (A–Z)</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSoloAprobados((prev) => !prev)}
            >
              {soloAprobados ? 'Mostrar todos los alumnos' : 'Solo aprobados (>= 5)'}
            </button>

            {seleccionado && (
              <span className="pill">
                Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
              </span>
            )}
          </div>
        </div>

        {/* Ticket 07.3: Estado vacío claro si la búsqueda no devuelve resultados */}
        {listaFiltrada.length === 0 ? (
          <div className="box box-warn" style={{ textAlign: 'center', padding: '1.25rem' }}>
            <p style={{ fontWeight: 600 }}>
              No se encontraron expedientes con esos criterios
            </p>
          </div>
        ) : (
          <div className="grid-2">
            {listaFiltrada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
