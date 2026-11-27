# M10.2. JSX con React — Evolución de Aplicación React (JSX)

Proyecto en **React 18 + Vite** evolucionado con estándares de entorno empresarial a partir del backlog de mejoras del sprint.

- **Autor/a:** Noelia Cantador
- **Módulo:** Desarrollo de Interfaces
- **Aplicación desplegada (Vercel):** [https://proyecto-base-m10-2-jsx-react-demo-2trrqzb15.vercel.app/](https://proyecto-base-m10-2-jsx-react-demo-2trrqzb15.vercel.app/)
- **Repositorio GitHub:** [https://github.com/NoeCB/-proyecto-base-m10-2-jsx-react-demo-](https://github.com/NoeCB/-proyecto-base-m10-2-jsx-react-demo-)

## Resumen de Mejoras Implementadas

- **Ticket 01 — Identidad Corporativa y Selector de Tema (Claro / Oscuro):**
  - Añadido botón en el `<header>` de `src/App.jsx` para alternar dinámicamente entre modo oscuro (`theme-dark`) y modo claro (`theme-light`) cambiando la clase CSS en el contenedor principal (`src/index.css`).
  - Añadido un `<footer>` corporativo al final de la aplicación con el nombre completo (**Noelia Cantador**), el módulo (**Desarrollo de Interfaces**) y el año actual calculado dinámicamente con JavaScript (`{new Date().getFullYear()}`).
- **Ticket 02 — Validación Reactiva de Formulario:**
  - Vinculado el `<input id="campo-alumno" />` de `src/components/01_SintaxisYFragmentos.jsx` a un estado controlado con `useState`.
  - Añadida validación en tiempo real que muestra un mensaje de error en rojo con `role="alert"` cuando el campo tiene entre 1 y 2 caracteres, y un saludo personalizado (`"Bienvenido/a al portal, [Nombre]"`) cuando tiene 3 o más caracteres.
- **Ticket 03 — Calculadora Fiscal con Descuentos e IVA Dinámico:**
  - Añadido `<select>` en `src/components/02_ExpresionesYEstilos.jsx` para seleccionar el tipo de IVA: General (21%), Reducido (10%) y Superreducido (4%).
  - Añadido campo numérico controlado para aplicar un descuento comercial (%) entre 0 y 50.
  - Mostrado el desglose completo con 2 decimales (Precio Base, Importe Descontado, Base Imponible, Cuota de IVA y Total Final) y resaltado del precio final en verde mediante `style={{ ... }}` cuando el descuento es mayor que 0.
- **Ticket 04 — Corrección de Bug de Producción ("La Trampa del 0") y Estado Vacío:**
  - Corregida la expresión `notificaciones && ...` por `notificaciones > 0 && ...` en `src/components/03_RenderizadoCondicional.jsx` para evitar que se pinte un `0` suelto en pantalla.
  - Añadido botón `"Marcar todas como leídas"` que reinicia el contador a `0` y permanece deshabilitado (`disabled={notificaciones === 0}`) cuando no hay avisos.
  - Mostrado el mensaje informativo `"Estás al día. No tienes notificaciones pendientes"` cuando `notificaciones === 0`.
- **Ticket 05 — Buscador en Tiempo Real y Control de Duplicados:**
  - Validación al dar de alta módulos en `src/components/04_ListasYKeys.jsx` para impedir nombres duplicados (sin distinguir mayúsculas de minúsculas), mostrando un aviso de error claro al usuario.
  - Añadido campo de búsqueda que filtra los módulos en tiempo real por nombre o código y contador dinámico `"Mostrando X de Y módulos"`.
- **Ticket 06 — Auditoría de Eventos y Banco de Pruebas XSS:**
  - Sustituido el indicador único por un historial de los últimos 5 eventos en `src/components/05_EventosYSeguridadXSS.jsx` renderizado con `.map()` y `key` única.
  - Añadido botón `"Limpiar historial"` y 3 botones de `"Cargar payload XSS de prueba"` con distintos vectores HTML/JS maliciosos para comprobar el escapado automático de JSX.
- **Ticket 07 — Buscador y Ordenación en el Panel de Expedientes:**
  - Añadido buscador de texto en `src/components/06_DemoIntegradora.jsx` para filtrar alumnos por nombre en combinación con el filtro `"Solo aprobados"`.
  - Añadido `<select>` de ordenación con las opciones: Nota (mayor a menor), Nota (menor a mayor) y Nombre (A–Z), además del estado vacío `"No se encontraron expedientes con esos criterios"`.
- **Ticket 08 — Alta Dinámica de Nuevos Expedientes:**
  - Convertida la lista de expedientes en un estado gestionado con `useState` en `src/components/06_DemoIntegradora.jsx`.
  - Añadido formulario controlado con Nombre completo (obligatorio), Nota (0 a 10) y Módulos separados por comas, añadiendo el nuevo alumno al grid con un `id` único y limpiando el formulario al enviar.
- **Ticket 09 — Componente Reutilizable de Cuadro de Mando (KPIs):**
  - Creado el componente `<ResumenKPIs alumnos={...} />` en `src/components/ResumenKPIs.jsx` e integrado en `src/components/06_DemoIntegradora.jsx`.
  - Muestra 3 tarjetas resumen calculadas dinámicamente sobre la lista actual: Total de alumnos, Nota media del grupo (2 decimales) y Porcentaje de aprobados (%), actualizándose automáticamente al añadir alumnos o aplicar filtros.
- **Ticket 10 — Persistencia en `localStorage` y Calidad de Producción:**
  - Guardado automático de la lista de expedientes en `localStorage` y carga inicial al arrancar la aplicación en `src/components/06_DemoIntegradora.jsx`.
  - Añadido botón `"Restablecer datos iniciales"` que elimina la clave de `localStorage` y recupera los 3 expedientes originales.
  - Verificado que la aplicación está libre de errores y warnings de React (`key`) y que `npm run build` compila limpiamente para producción.

## Puesta en marcha rápida

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Generar build de producción:
   ```bash
   npm run build
   ```
