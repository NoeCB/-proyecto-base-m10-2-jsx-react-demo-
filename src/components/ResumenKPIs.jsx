// ============================================================================
// [TICKET 09] COMPONENTE REUTILIZABLE DE CUADRO DE MANDO (KPIs)
// ----------------------------------------------------------------------------
// Muestra 3 tarjetas resumen calculadas dinámicamente sobre la lista actual:
// 1. Total de alumnos
// 2. Nota media del grupo (2 decimales)
// 3. Porcentaje de aprobados (%)
// ============================================================================

export default function ResumenKPIs({ alumnos = [] }) {
  const totalAlumnos = alumnos.length;

  const notaMedia =
    totalAlumnos > 0
      ? (alumnos.reduce((acc, alumno) => acc + Number(alumno.nota), 0) / totalAlumnos).toFixed(2)
      : '0.00';

  const aprobados = alumnos.filter((alumno) => Number(alumno.nota) >= 5).length;
  const porcentajeAprobados =
    totalAlumnos > 0 ? ((aprobados / totalAlumnos) * 100).toFixed(1) : '0.0';

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '1rem'
      }}
    >
      <div className="box box-success">
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
          Total de alumnos
        </p>
        <p style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--primary)', marginTop: '0.2rem' }}>
          {totalAlumnos}
        </p>
      </div>

      <div className="box box-warn">
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
          Nota media del grupo
        </p>
        <p style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--amber)', marginTop: '0.2rem' }}>
          {notaMedia}
        </p>
      </div>

      <div className="box box-success">
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>
          Porcentaje de aprobados (%)
        </p>
        <p style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--green)', marginTop: '0.2rem' }}>
          {porcentajeAprobados}%
        </p>
      </div>
    </div>
  );
}
