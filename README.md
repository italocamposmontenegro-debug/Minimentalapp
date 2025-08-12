
# MMSE·PRO — Asistente de Puntaje Clínico (versión demo estática)

**Qué es:** Un prototipo *ready-to-deploy* para uso profesional que permite registrar rápidamente ítems del MMSE (u otros), sumar puntaje en tiempo real y mostrar una interpretación **configurable** según tu protocolo.

## Características
- UI oscura con acentos dorados (responsiva y lista para móvil).
- Registro rápido con botones grandes y **atajos de teclado** (1 = correcto, 0 = incorrecto, S = guardar).
- **Cálculo automático** y barra de progreso visual.
- **Interpretación editable** mediante umbrales configurables (normal / límite / bajo).
- **Exportación JSON** local (no hay servidor) y opción de **Imprimir/Guardar PDF** usando `window.print()`.
- **Sin dependencias externas**: funciona en GitHub Pages / Netlify.
- Texto legal: recurso educativo para **uso profesional**, no reemplaza evaluación clínica completa.

## Despliegue
- **GitHub Pages**: sube estos archivos a una rama `main` y activa Pages → *Deploy from branch*.
- **Netlify**: arrastra la carpeta o conecta tu repositorio; no requiere build.

## Personalización
- Edita `MMSE_SECTIONS` en `app.js` para cambiar textos/ítems.
- Ajusta colores en `styles.css` (variables CSS).
- Añade tu logo en `assets/logo.svg`.

> **Disclaimer**: este recurso no implementa almacenamiento en servidor ni cifrado. Si requieres manejo de datos sensibles, añade consentimiento, anonimización y políticas alineadas a la normativa local.
