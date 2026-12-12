# Guía EB1: Estructura por Ventanas, GitHub Pages y Adaptación Rápida

## 1. Estructura de archivos (cada ventana / pestaña con su HTML, CSS y JS)

Cada ventana y cada pestaña está separada en sus propios 3 archivos, más los 2 archivos globales (`styles.css` y `app.js`) para que cambies **colores 60-30-10** y **datos del caso** en un solo lugar:

```text
EB1/
├── index.html              ← Ventana 1: Inicio de sesión clásico + Google
├── segmento.html           ← Ventana 2: Selección de Segmento Objetivo
├── preferencias.html       ← Ventana 3: Personalizar intereses + accesibilidad
├── inicio.html             ← Pestaña 1 App: Bienvenida del segmento + progreso
├── explorar.html           ← Pestaña 2 App: Buscador, categorías, filtros y catálogo
├── planes.html             ← Pestaña 3 App: Seguimiento de reservas y guardados offline
├── perfil.html             ← Pestaña 4 App: Accesibilidad, control del Bot IA y sesión
│
├── styles.css              ← GLOBAL: Regla 60-30-10 (:root), header, modales y Bot IA
├── app.js                  ← GLOBAL: Objeto CONFIG del caso, estado compartido y Bot IA
│
├── css/
│   ├── login.css           ← Estilos exclusivos de index.html
│   ├── segmento.css        ← Estilos exclusivos de segmento.html
│   ├── preferencias.css    ← Estilos exclusivos de preferencias.html
│   ├── inicio.css          ← Estilos exclusivos de inicio.html
│   ├── explorar.css        ← Estilos exclusivos de explorar.html
│   ├── planes.css          ← Estilos exclusivos de planes.html
│   └── perfil.css          ← Estilos exclusivos de perfil.html
│
└── js/
    ├── login.js            ← Lógica exclusiva de index.html
    ├── segmento.js         ← Lógica exclusiva de segmento.html
    ├── preferencias.js     ← Lógica exclusiva de preferencias.html
    ├── inicio.js           ← Lógica exclusiva de inicio.html
    ├── explorar.js         ← Lógica exclusiva de explorar.html
    ├── planes.js           ← Lógica exclusiva de planes.html
    └── perfil.js           ← Lógica exclusiva de perfil.html
```

---

## 2. Los 4 entregables exactos del EB1 (Página 11 del examen)

| N.° | Entregable | Qué contiene | Ejemplo de nombre |
|---|---|---|---|
| **1** | **Código fuente (.ZIP)** | Todos los `.html`, `styles.css`, `app.js` y las carpetas `css/` y `js/` | `HCI_EB1_202620_U202312345.zip` |
| **2** | **Enlace al repositorio GitHub** | URL **pública** del repositorio | `https://github.com/TU-USUARIO/HCI_EB1_202620_U202312345` |
| **3** | **Enlace a GitHub Pages** | URL **pública y funcional** desplegada | `https://TU-USUARIO.github.io/HCI_EB1_202620_U202312345/` |
| **4** | **Documento Word (.docx)** | Capturas de las interfaces + prompts y respuestas de Gemini IA (si la usaste) | `HCI_EB1_202620_U202312345_EVIDENCIAS.docx` |

---

## 3. Cómo subir toda esta estructura a GitHub y activar GitHub Pages

1. Entra a **github.com** → **New repository** → nombre `HCI_EB1_202620_TU_CODIGO` → marca **Public** → **Create repository**.
2. **Subir archivos:**
   - **Por la web de GitHub:** haz clic en *"uploading an existing file"* y arrastra juntos los **7 archivos `.html`**, `styles.css`, `app.js` y las **2 carpetas `css` y `js`** (no subas este archivo `.md`). Asegúrate de que `index.html` quede en la raíz → **Commit changes**.
   - **O desde la terminal de VS Code:**
     ```powershell
     git init
     git add *.html styles.css app.js css js
     git commit -m "Entrega EB1"
     git branch -M main
     git remote add origin https://github.com/TU-USUARIO/HCI_EB1_202620_TU_CODIGO.git
     git push -u origin main
     ```
3. **Activar GitHub Pages:** ve a **Settings** → **Pages** → en **Branch** elige **`main`** y **`/ (root)`** → **Save**. Espera ~1 minuto y abre el enlace `https://tu-usuario.github.io/HCI_EB1_202620_TU_CODIGO/`.

---

## 4. Qué tocar en el examen para adaptarla en minutos

1. **Colores (Regla 60-30-10):** abre `styles.css` y edita solo `--c-60`, `--c-30` y `--c-10` en `:root` (ya tienes 6 paletas listas en comentarios arriba).
2. **Datos del caso (Marca, Segmentos, Catálogo, Ayuda `?` y Bot IA):** abre `app.js` y edita el objeto `CONFIG` al inicio del archivo.
3. **Títulos o frases específicas de una ventana:** abre el `.html` de esa ventana (`index.html`, `segmento.html`, `explorar.html`, etc.) y busca `CAMBIAR AQUÍ`.

---

## 5. Principios HCI cumplidos para justificar en la Parte I

- **Dan Brown (Arquitectura de Información):**
  - *Divulgación progresiva:* flujo paso a paso por ventanas (`index.html` → `segmento.html` → `preferencias.html` → app) + bloques desplegables `<details>` en el modal de detalle.
  - *Clasificación múltiple:* en `explorar.html` puedes hallar opciones por buscador, chips de categoría, filtros rápidos y 4 criterios de ordenamiento.
  - *Navegación enfocada:* barra limpia de 4 pestañas, *stepper* 1-2-3 en el registro y *breadcrumb* de ubicación.
- **UI Design:**
  - *Contraste:* regla 60-30-10 en `styles.css` + modo Alto Contraste.
  - *Repetición:* mismas tarjetas, botones, chips y radios en todas las ventanas.
  - *Proximidad:* etiqueta + input + pista/error agrupados; precio total junto al botón de acción.
- **Jakob Nielsen (Usabilidad):**
  - *Visibilidad del estado:* *stepper* de pasos, barra de progreso en `inicio.html`, línea de etapas en `planes.html`, indicador En línea / Sin conexión y notificaciones *Toast*.
  - *Prevención de errores:* validación en vivo en `index.html`, botón Mostrar contraseña, modal de confirmación antes de reservar/cancelar y servicio adicional apagado por defecto.
  - *Relación con el mundo real:* lenguaje natural cotidiano, desglose transparente de costos e íconos familiares.
- **Diseño Inclusivo + Human-AI Interaction:**
  - *Considera la situación:* Texto grande, Alto contraste, Modo simple, Modo sin conexión y diseño adaptable a celular (barra inferior) y laptop (barra superior).
  - *Prioriza el contenido:* portada enfocada en la acción clave del segmento activo.
  - *Deja al usuario mandar:* botón Omitir, cambio libre de segmento en `perfil.html`, y **Bot IA** con explicación (**"¿Por qué?"**), botones **Ver detalles / No, gracias**, selector de criterio y botón **Pausar IA**.
