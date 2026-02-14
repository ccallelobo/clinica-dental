# Clínica Dental — Sistema de demos personalizadas

Sistema de plantillas web premium para clínicas dentales. Cada demo se personaliza con los datos reales de una clínica y se despliega como sitio independiente.

**Stack:** HTML/CSS/JS puro | Sin frameworks | Sin build step | Deploy en Vercel

---

## Demos en producción

| Demo | Ubicación | Live |
|------|-----------|------|
| Estudio Dental Sonríe | Mieres, Asturias | [Ver demo](https://estudio-dental-sonrie.vercel.app) |
| Clínica Dental Ángel Lantarón | Torrelavega, Cantabria | Pendiente |

---

## Estructura

```
clinica-dental/
├── index.html                          ← Plantilla base (4 páginas)
├── tratamientos.html
├── sobre-nosotros.html
├── contacto.html
├── css/styles.css                      ← Design system compartido (~1800 líneas)
├── js/
│   ├── main.js                         ← Nav, mobile menu, formularios
│   └── animations.js                   ← Scroll reveals, counters, Barba.js
├── comercial/                          ← Material de ventas (standalone)
│   ├── auditoria.html                  ← Auditoría SEO como gancho comercial
│   ├── caso-estudio.html               ← Caso de éxito con métricas
│   └── one-pager.html                  ← Propuesta de servicios
└── demos/                              ← Una carpeta por clínica
    ├── estudio-dental-sonrie/
    └── clinica-dental-angel-lantaron/
```

Cada demo es **autónoma**: contiene sus propias 4 páginas HTML + copia del CSS/JS + sitemap/robots/manifest. Se despliega directamente con `npx vercel`.

---

## Qué incluye cada demo

**4 páginas completas:**
- **Inicio** — Hero, servicios destacados, testimonios, CTA
- **Tratamientos** — Grid de servicios con descripción y precios orientativos
- **Sobre nosotros** — Historia, equipo, valores, cifras animadas
- **Contacto** — Formulario, mapa, horarios, datos de contacto

**SEO y técnico:**
- Meta tags completos (Open Graph, Twitter Cards, geo tags)
- Schema.org JSON-LD (`Dentist`, `MedicalProcedure`, `AggregateRating`)
- `sitemap.xml`, `robots.txt`, `site.webmanifest`
- Canonical URLs con dominio real de la clínica

**Accesibilidad:**
- Skip navigation
- Aria labels y roles semánticos
- Respeta `prefers-reduced-motion`

**Rendimiento:**
- Zero dependencies locales (fonts y Barba.js por CDN)
- Imágenes de Unsplash (URLs directas)
- CSS custom properties como design system

---

## Design system

Paleta teal/cream con acentos gold. Tipografía: **DM Serif Display** (títulos) + **Plus Jakarta Sans** (cuerpo).

```css
--teal: #167a6f;
--cream: #faf8f4;
--gold: #c4a265;
```

Responsive mobile-first con breakpoints en 400 / 600 / 900 / 1024px.

---

## Crear una nueva demo

```bash
# 1. Copiar la demo de referencia
cp -r demos/estudio-dental-sonrie demos/nueva-clinica

# 2. Personalizar las 4 páginas HTML con datos reales
#    (nombre, dirección, teléfono, equipo, testimonios, coordenadas...)

# 3. Actualizar sitemap.xml, robots.txt y site.webmanifest con el dominio

# 4. Verificar que no quedan datos de la demo anterior
grep -r "Sonríe\|Mieres" demos/nueva-clinica/

# 5. Deploy
cd demos/nueva-clinica && npx vercel
```

### Datos que se personalizan

Nombre y logo | Dirección y teléfono | Email y dominio | Coordenadas geo | Rating de Google | Equipo (nombres y roles) | Testimonios (nombres y ciudades) | Área de servicio | Fecha de fundación (Schema.org)

---

## Material comercial

Páginas HTML standalone usadas en el proceso de venta:

- **`auditoria.html`** — Auditoría SEO personalizada que se envía como primer contacto
- **`caso-estudio.html`** — Caso de éxito con métricas reales (Lighthouse 38 → 98, carga 6.2s → 1.4s)
- **`one-pager.html`** — Resumen de servicios y pricing

---

## Flujo de trabajo

```
Investigar clínica → Crear demo personalizada → Deploy a Vercel → Enviar propuesta
```

---

*HTML/CSS/JS puro. Sin frameworks. Sin npm. Solo código limpio y resultados.*
