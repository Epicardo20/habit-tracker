# Habit Tracker – Rastreador de Hábitos

App para registrar hábitos diarios con arquitectura modular ES6, persistencia en localStorage, anillo de progreso SVG animado y vista de estadísticas semanales.

## Estructura

```
habit-tracker/
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── css/
    │   ├── variables.css   — Design tokens
    │   ├── reset.css       — Base / normalize
    │   ├── layout.css      — App shell, sidebar, vistas
    │   ├── components.css  — Cards, check buttons, modal, forms
    │   └── animations.css  — Keyframes y clases de animación
    └── js/
        ├── storage.js      — Capa localStorage (load/save/clear)
        ├── date.js         — Utilidades de fecha y frecuencia
        ├── streaks.js      — Cálculo de rachas y completion rate
        ├── render.js       — Renderizado: ring, lista, sidebar
        ├── stats.js        — Vista estadísticas semanales
        ├── modal.js        — Modal agregar/editar hábito
        └── main.js         — Estado global, eventos, orquestación
```

## Tecnologías

- ES6 Modules nativos (`type="module"`)
- CSS custom properties + animaciones CSS puras
- SVG animado (anillo de progreso con `stroke-dashoffset`)
- Web Storage API (`localStorage`)
- Google Fonts: Space Grotesk + Space Mono
- Sin dependencias externas

## Cómo correrlo

```bash
# Necesita servidor HTTP por los módulos ES6
python -m http.server 3000
# o
npx serve .
```

## Funcionalidades

- ✅ Marcar / desmarcar hábitos con animación
- 📊 Anillo SVG de progreso diario animado
- 📅 Puntos semanales en cada hábito (últimos 7 días)
- 🔥 Rachas consecutivas calculadas algorítmicamente
- ➕ Agregar hábitos con emoji, color y frecuencia (diario / lun-vie / fin de semana)
- ✏️ Editar y eliminar hábitos existentes
- 📈 Vista de estadísticas semanales con barras de progreso por día
- 💾 Persistencia completa en localStorage
- 🌱 Datos demo pregenerados para ver funcionalidades

---
Desarrollado por [Jesus Ricardo Avila Cortes](https://portafolioricardo21.netlify.app/)
