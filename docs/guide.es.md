# Guía de dirección creativa e ingeniería de experiencias digitales

Esta guía describe en español el flujo de la skill. El archivo instalable y las referencias detalladas están en inglés; el agente debe responder en el idioma del usuario. No hay que aplicar un estilo fijo ni perseguir una puntuación de premios como garantía.

## Alcance y preservación

Para criticar, analiza el render y propone mejoras sin modificar código salvo petición. Para pulir, limita los cambios al componente o efecto solicitado. Para una web nueva o un rediseño amplio, recorre el flujo completo. Antes de intervenir en una web existente, revisa el estado de git sin modificarlo, los componentes, rutas, tokens, interacciones, contratos de datos, autenticación y pruebas. Conserva funcionalidad, identidad y decisiones aprobadas; evita cambios globales que rompan otras vistas. No instales dependencias ni skills, descargues recursos, hagas commits, push o publiques sin autorización. No inventes cifras, testimonios ni resultados. Usa materiales propios o autorizados; identifica ilustraciones sintéticas y placeholders.

## Modo colaborativo: primero identidad, después secciones

En webs nuevas y rediseños amplios este es el modo predeterminado. Pregunta solo por decisiones no resueltas y respeta la identidad aprobada. Confirma primero la paleta (hex y roles), tipografía, protagonista visual o motivo recurrente (nombre, significado, forma, tratamiento, fuente y evolución), logo, materiales, sistema de tamaños/espaciado, personalidad de movimiento y restricciones. Si falta la dirección global, ofrece tres conceptos coherentes. No impongas un objeto 3D; una identidad tipográfica también es válida. Espera la aprobación explícita de la base creativa.

Después, acuerda el mapa general de secciones y su propósito. No diseñes ni implementes la página completa de una vez. Trabaja en una sección activa, normalmente el hero: presenta tres alternativas realmente diferenciadas dentro de la misma identidad; recomienda una y espera la selección. Refina el diseño seleccionado, define desktop/móvil, copy, estados, motion y transición, y solicita aprobación antes de implementar. Implementa únicamente lo autorizado, comprueba el render real y pide aceptación antes de pasar a otra sección. Si el usuario solo quiere planificar, no edites el código y registra la implementación como pendiente. Una referencia exacta ya aprobada no requiere reabrir la selección. No repitas preguntas contestadas.

Al terminar, integra las transiciones y verifica la experiencia completa. Mantén un diario local con alternativas, decisiones, referencias, prompts saneados, versiones conocidas, capturas diferenciando mockups de renders reales, pruebas, métricas y próximos pasos. No inventes aprobaciones ni evidencia. El modo autónomo solo se activa por delegación explícita; conserva el flujo por secciones y registra decisiones del agente. Para ajustes puntuales y críticas, usa el flujo reducido. [Protocolo canónico](../skills/elevum/references/collaborative-workflow.md).

## Nueve fases

1. **Discovery:** audiencia, acción esperada, frase memorable, elemento diferenciador, evidencia real, percepción en los primeros cinco segundos y qué sobra. Reúne imágenes, marca, textos, fuentes licenciadas, stack y restricciones. Si falta un recurso, documenta tamaño y propósito. Pregunta en los puntos de aprobación y ante decisiones importantes o bloqueantes; declara supuestos reversibles.
2. **Creative Research:** busca de tres a seis referencias cuando sea posible. Extrae principios de composición, editorial, cine, arquitectura o packaging. No copies diseños ni inventes fuentes.
3. **Art Direction:** confirma la identidad global y, para cada sección nueva en modo colaborativo, presenta tres conceptos distintos dentro de ella. Recomienda uno y espera selección; respeta conceptos ya aprobados.
4. **Visual Language:** define tokens, jerarquías, grid, espaciado, tratamiento de imágenes, sombras, radios y tipografía. Primero el diseño estático.
5. **Storyboard:** cada sección tiene propósito, contenido, foco, intensidad 1–5, recorrido de mirada, transición y alternativa móvil. Alterna picos y descanso, mantén calidad en páginas internas.
6. **Motion Direction:** elige personalidad, escala de duraciones, curvas y transiciones. El movimiento debe explicar, dirigir la atención o aportar significado. No es obligatorio.
7. **Implementation:** contenido real y estructura → composición → movimiento → detalle y optimización. Respeta el stack y verifica regresiones.
8. **Visual Critique:** revisa renders reales, referencias, estados, teclado, móvil y rendimiento. Declara qué se pudo medir.
9. **Refinement:** corrige según impacto y verifica de nuevo. Máximo tres rondas o el límite acordado; informa pendientes sin inflar notas.

## Catálogo de direcciones artísticas

| Dirección | Lenguaje | Riesgo |
|---|---|---|
| Editorial | Tipografía, columnas, ritmo y tensión de escala | Parecer blog |
| Minimalista | Precisión, espacio negativo y detalle | Vacío sin intención |
| Inmersiva | Sujeto grande, capas y profundidad | Convertirse en plantilla |
| Experimental | Interacción, sorpresa y reglas propias | Perder usabilidad |
| Brutalista | Estructura expuesta, choque y crudeza | Confundir descuido con intención |
| Cinematográfica | Encuadre, luz, cámara, montaje | Peso excesivo |

La escala heroica (70–90% del viewport), el título enorme con `clamp()`, el parallax y la continuidad sin cortes son recetas opcionales, no requisitos. Adapta la composición al dispositivo; no encojas sin más el escritorio.

## Tipografía, composición y color

Elige fuentes por personalidad, legibilidad, idioma y licencia. Usa normalmente una o dos familias; define escala, peso, tracking, kerning óptico, interlineado y medida de lectura (55–75 caracteres como referencia). Conserva texto semántico incluso en tipografía cinética. Prueba saltos, fuentes alternativas y zoom. El grid se rompe para dirigir la mirada, no por decoración. Controla pesos, puntos focales, profundidad y espacios de descanso. Los materiales deben salir del concepto; papel, metal, tela, vidrio o grano pueden aportar identidad. Una paleta con fondo, tinta y uno o dos acentos es un punto de partida, no un dogma. Comprueba contraste de texto normal 4.5:1, grande 3:1 y componentes no textuales aplicables 3:1; no dependas del color únicamente.

## Anti-slop

Evita tarjetas repetitivas, bento grids sin jerarquía, simetría automática, iconos ornamentales, neones, glassmorphism o sombras/radios por defecto cuando no los justifique el concepto. No prohíbas un patrón útil solo porque es habitual. Sustituye textos vacíos por beneficios y hechos reales. Evita entradas fade-up idénticas y componentes visualmente ajenos a la marca. Haz la prueba del logo cambiado: si todo parece intercambiable, refuerza materiales, contenido, composición o interacciones propias. Los controles comunes deben seguir siendo reconocibles y usables.

## Storytelling, movimiento y tecnología

Una narrativa puede ser antes → problema → decisión → resultado, pero el contenido manda. Haz claro qué es y qué hacer desde el inicio. Usa morphing, match cuts, shared elements, desplazamientos de cámara, cambios de material o cortes directos según significado. Considera transiciones entre rutas sin bloquear navegación, historial ni enlaces. Para parallax, profundidad diferenciada, transforms, amplitud moderada, capas sobredimensionadas, scroll y cursor en wrappers separados, y reduced motion estático. Evita ocultar el contenido crítico hasta que termine un reveal.

CSS/WAAPI para animaciones simples; CSS scroll-driven como mejora progresiva; View Transitions o Flip para continuidad; Anime.js, GSAP o el motor existente para coreografías; SVG/Canvas para 2D; Three.js/WebGL para escenas y shaders cuando aporten. No impongas librerías ni dos motores de scroll. Consulta documentación oficial y limpia listeners/loops al desmontar. Repertorio creativo: dithering, halftone, distorsión, tipografía cinética, despieces 3D, montaje, diagramas interactivos, texturas y composición silenciosa. Cada técnica necesita intención, alternativa y presupuesto.

## Rendimiento y accesibilidad

Objetivos iniciales ajustables: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 en percentil 75 de datos de campo; JS inicial ~200KB comprimidos, medios del hero ~250KB cuando sea realista. Optimiza imágenes y fuentes, difiere 3D y recursos pesados, evita tareas largas y loops innecesarios, pausa escenas fuera de vista. Busca estabilidad de frames (por ejemplo 60fps en pantalla de 60Hz). Ajusta calidad por capacidades y preferencias: A completa, B ligera, C estática equivalente; reduced motion no significa dispositivo débil. Comprueba teclado, foco, accesibilidad, touch, zoom, overflow, navegación, estados y compatibilidad. Lighthouse y DevTools son laboratorio; INP de campo requiere datos reales. No inventes datos ni confundas emulación con dispositivo real.

## Controles de calidad y autocrítica

- **Concepto:** relevante, original y reconocible.
- **Estático:** buena composición sin animaciones.
- **Identidad:** coherencia en secciones y estados.
- **Motion:** intención, alternativas y reversibilidad cuando aplica.
- **Ingeniería:** funcionalidad preservada, accesibilidad y presupuestos verificados o limitaciones declaradas.
- **Experiencia completa:** evidencia en desktop/móvil, acciones claras, narrativa y problemas pendientes documentados.

Revisa desde cinco perspectivas: dirección creativa, diseño visual, motion, ingeniería y visitante nuevo. Usa capturas reales a 1440×900 y 390×844, otros tamaños relevantes, muestras cada 5% del scroll cuando aporte, estados clave, video/trace si es posible y comparación con referencias. No inventes defectos para alcanzar una cuota. Si se usa la rúbrica interna, puntúa solo con evidencia: originalidad, identidad, composición, tipografía, storytelling, motion, usabilidad, accesibilidad, rendimiento, consistencia e impacto emocional. 10 = referencia con evidencia comparativa; 9 = excelente sin defectos materiales observados; 8.5 = sólido con defectos menores; 7 = correcto pero genérico; 5 o menos = confuso o roto. N/A cuando no aplique o no se pueda verificar. El umbral 8.5 orienta iteraciones, no obliga a puntuar alto. No equivale a notas de Awwwards.

### Refinamiento basado en evidencia

Aplica cuatro principios según el alcance: **crítica visual anotada**, con capturas originales y copias señaladas o descripciones precisas; **validación aislada**, separando composición, tipografía, material, luz, geometría o movimiento según aplique; **control de regresión visual**, con antes/después en condiciones equivalentes y diferencias declaradas; y **refinamiento antes que regeneración**, conservando fortalezas y corrigiendo causas concretas. En 3D, usa silueta, clay, wireframe y render de materiales cuando aporten información. Distingue síntomas observados de hipótesis técnicas, registra criterios de aceptación por defecto y verifica cada corrección. No inventes evidencia ni ocultes problemas con efectos. Solicita aprobación para reconstrucciones importantes en modo colaborativo. Consulta el [protocolo canónico](../skills/elevum/references/visual-critique.md#evidence-driven-refinement).

Entrega concepto, cambios y preservación, pruebas realmente ejecutadas, evidencia, fortalezas, problemas prioritarios, limitaciones y siguiente paso. Usa el [protocolo de benchmark](../examples/benchmark.md) para evaluar la skill con y sin ella. No se han realizado esos benchmarks todavía.

## Sizing, microinteracciones y skills especializadas
Define tokens reutilizables de tamaños, padding, margin, gap, alturas de controles, iconos y contenedores. Reutiliza componentes y comprueba alineación, responsive y excepciones justificadas. No fuerces el mismo patrón en cada sección. Todo control debe ofrecer feedback perceptible en sus estados aplicables (hover, foco, press, disabled, loading, error y éxito); no todo necesita animación. Consulta [design system](../skills/elevum/references/design-system.md) y [microinteractions](../skills/elevum/references/microinteractions.md). Antes de implementar técnicas complejas, busca skills instaladas, luego fuentes oficiales y recursos confiables; inspecciona y pide permiso antes de instalar. Consulta [skill discovery](../skills/elevum/references/skill-discovery.md).
