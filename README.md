# ⚛️ Newton Laws — Las Tres Leyes del Movimiento

Aplicación web educativa e interactiva sobre las Tres Leyes del Movimiento de Newton, con animaciones avanzadas, reproductor de video integrado y diseño responsivo.

## Descripción

Plataforma de aprendizaje interactivo que explica las leyes fundamentales de la física de Newton con:

- **Contenido educativo detallado** de cada ley con enunciados, explicaciones y ejemplos
- **Aplicaciones tecnológicas reales** (automotriz, aeroespacial, robótica)
- **Animaciones de scroll** (fade-in, slide, partículas flotantes)
- **Reproductor de YouTube** integrado con sugerencias de videos
- **Descarga del proyecto** como ZIP desde el navegador
- **Diseño responsivo** con menú hamburguesa para móviles

## Tecnologías

| Componente | Tecnología |
|---|---|
| Markup | HTML5 semántico |
| Estilos | CSS3 (Custom Properties, Grid, Flexbox, animaciones) |
| Lógica | JavaScript ES6+ (módulos, clases) |
| Iconos | Font Awesome 6.0 |
| Tipografía | Google Fonts (Poppins, Roboto) |
| Descarga | JSZip 3.10 |

## Arquitectura

```
├── Index.html                    # Página principal (SPA)
├── styles.css                    # Sistema de diseño completo
├── serve.py                      # Servidor local de desarrollo
├── build.bat                     # Script de build (Windows)
└── src/js/
    ├── main.js                   # Punto de entrada
    ├── app.js                    # Clase App (orquestador)
    ├── config.js                 # Configuración centralizada
    ├── utils.js                  # Utilidades DOM
    ├── core/
    │   └── BaseComponent.js      # Clase base (ciclo de vida)
    └── modules/
        ├── Navigation.js         # Navegación + menú móvil
        ├── YouTubePlayer.js      # Reproductor de video
        ├── Animations.js         # Scroll animations + partículas
        └── DownloadHandler.js    # Generación de ZIP
```

## Contenido Educativo

### Primera Ley — Ley de Inercia
> Un objeto en reposo permanece en reposo, y un objeto en movimiento permanece en movimiento rectilíneo uniforme, a menos que actúe sobre él una fuerza externa neta.

### Segunda Ley — F = m × a
> La aceleración de un objeto es directamente proporcional a la fuerza neta aplicada e inversamente proporcional a su masa.

### Tercera Ley — Acción y Reacción
> Por cada acción hay una reacción igual en magnitud y opuesta en dirección.

## Ejecución

```bash
# Opción 1: Servidor Python
python serve.py
# Se abre automáticamente en http://localhost:8000

# Opción 2: Abrir directamente
# Abrir Index.html en el navegador

# Build (Windows)
build.bat
```

## Características Técnicas

- **Intersection Observer API** para animaciones al scroll
- **LocalStorage** para persistir último video reproducido
- **Arquitectura modular** con patrón BaseComponent
- **Paleta científica** inspirada en espacio, plasma y electromagnetismo
- **Accesibilidad**: alto contraste, semántica HTML, soporte forced-colors

## Autores

- **Lian Parra** — [GitHub](https://github.com/lianparra17)
- **Yulieth Caro**

---

*Proyecto académico SENA — Material educativo de física.*
