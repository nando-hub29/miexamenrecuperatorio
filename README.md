# Clasificador Web de Evidencias OVNI

Simulador interactivo para evaluar y clasificar evidencias OVNI a partir de criterios sencillos.

---

## Descripción

Esta aplicación permite ingresar datos de un presunto avistamiento (nombre, lugar, testigos, video, imagen, detección por radar y explicación científica) y calcula un puntaje de confiabilidad que clasifica la evidencia como débil, moderada o fuerte.

El proyecto incluye también una galería de imágenes y páginas secundarias con recursos y un formulario de contacto simulado.

## Características principales

- Formulario interactivo con validación mínima (nombre y lugar obligatorios).
- Cálculo de puntaje según criterios (video 3 pts, imagen 2 pts, radar 4 pts, >3 testigos 2 pts, sin explicación 3 pts).
- Resultado mostrado dinámicamente con estilos que cambian según la clasificación.
- Galería con lightbox, microanimaciones y comando sugerido para descargar imágenes desde Release 02 (war.gov).
- Páginas: `index.html`, `archivos.html`, `contacto.html`.

## Estructura de carpetas (requerida)

proyecto-recuperatorio-ovni/

- index.html
- README.md
- css/
  - estilos.css
- js/
  - script.js
- img/
  - (imagenes-del-proyecto)

> Nota: en este repositorio las hojas de estilo y scripts están en `css/` y `js/` respectivamente.

## Uso local

1. Abrir `index.html` con un navegador moderno (doble clic o `File -> Open`).
2. Completar el formulario y presionar *Calcular Confiabilidad*.
3. Clic en las miniaturas de la galería para ver en tamaño grande (lightbox).

## Descargar imágenes desde Release 02 (sugerido)

Ejecuta este comando en la raíz del proyecto para intentar descargar imágenes públicas desde la página oficial Release 02:

```bash
mkdir -p img && wget -r -l1 -nd -H -A jpg,jpeg,png -P img "https://www.war.gov/ufo/?releaseDate=Release+02"
```

Advertencia: la estructura del sitio externo puede impedir que wget obtenga directamente todas las imágenes; puede requerir inspección manual de URLs y descarga selectiva.

## Despliegue en GitHub Pages (rápido)

1. Crea un repositorio público en GitHub y sube los archivos.
2. En la configuración del repositorio -> Pages, selecciona la rama `main` y la carpeta `/ (root)` como fuente.
3. Guarda y espera unos minutos; la página estará disponible en `https://<tu-usuario>.github.io/<tu-repo>/`.

## Checklist del proyecto (auto-evaluación)

- [ ] Tema relacionado con OVNIs o archivos desclasificados.
- [ ] HTML, CSS y JS en archivos separados.
- [ ] Uso de `header`, `main`, `footer` y etiquetas semánticas.
- [ ] Formulario con `label`, `input`, `select`, `textarea` y botones.
- [ ] Validación de campos obligatorios.
- [ ] Uso de DOM y `addEventListener` para interactividad.
- [ ] Diseño responsivo y paleta coherente.
- [ ] Repositorio público y página en GitHub Pages (opcional).

## Créditos y fuentes

- Recursos oficiales de referencia: https://www.war.gov/ufo/?releaseDate=Release+02

---

Si quieres, puedo:

- Generar un `README.md` más largo (con capturas de pantalla). 
- Preparar el repositorio para publicar en GitHub (archivos `.gitignore`, instrucciones de commit y push). 
- Buscar imágenes concretas en la Release 02 y listarlas en `archivos.html`.
