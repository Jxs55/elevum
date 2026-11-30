# Elevum — Dirección creativa e ingeniería de experiencias digitales

[English](README.md) · [Guía completa en español](docs/guide.es.md)

Skill de código abierto para agentes de desarrollo: landings, portfolios y experiencias digitales con identidad propia, composición cuidada, tipografía, storytelling, movimiento intencional y rendimiento. No es una plantilla, una librería UI ni una garantía de premios.

## Instalación

Desde tu proyecto ejecuta:

```bash
npx skills add Jxs55/elevum --skill elevum
```

Elige tu agente o indica `-a codex` o `-a claude-code`. También puedes copiar toda la carpeta `skills/elevum` a la ubicación de skills que admita tu agente. El archivo principal está en inglés y el agente debe responder en tu idioma. Consulta el [CLI](https://github.com/vercel-labs/skills) para requisitos vigentes. La compatibilidad se diseñó según Agent Skills, pero no se ha probado en todos los agentes.

## Uso

> Usa Elevum para rediseñar esta landing sección por sección. Primero pregúntame por la identidad creativa. Conserva la funcionalidad, presenta tres alternativas por sección, espera mi selección y aprobación, implementa únicamente lo aprobado y documenta las decisiones y las pruebas.

Para una web nueva o un rediseño completo, el modo colaborativo es el predeterminado:

1. Acordar identidad: paleta, tipografía, protagonista visual o motivo recurrente, significado, método de producción, materiales, sizing y movimiento. Comparar alternativas si hay decisiones pendientes.
2. Aprobar el mapa de secciones, su propósito y la evolución o ausencia intencional del protagonista. Definir interacciones distintivas y si una apertura o pantalla de carga aporta valor.
3. Explorar tres propuestas por sección, seleccionar y refinar una, aprobar el diseño.
4. Prototipar por separado los recursos complejos, validar fidelidad estática antes de animarlos e integrarlos, implementar solo la sección aprobada y solicitar aceptación tras auditar el render.
5. Integrar secciones aprobadas, validar la experiencia y mantener un diario creativo.

La planificación no autoriza editar código. El modo autónomo requiere delegación explícita; las críticas y ajustes pequeños mantienen un flujo ligero. Consulta la [guía de uso en inglés](docs/usage.md) y la [guía en español](docs/guide.es.md).

[Cómo aprovechar Elevum al máximo](docs/workflow.es.md) · [Orquestación opcional (EN)](docs/orchestration.md)

La skill incluye nueve fases adaptativas, protocolo anti-slop, biblioteca de patrones, controles de calidad, plantillas y auditoría visual opcional. Los [ejemplos](examples/README.md) son briefs, no resultados reales. Los benchmarks están pendientes: [protocolo](examples/benchmark.md).

Refina con evidencia: señala defectos concretos, aísla dimensiones del diseño, compara antes y después en condiciones equivalentes y conserva lo que funciona. Consulta [crítica visual y refinamiento](skills/elevum/references/visual-critique.md#evidence-driven-refinement).

Registra los aprendizajes generalizables de cada proyecto y sus evidencias para mejorar la skill; no modifiques la skill instalada ni publiques cambios sin autorización. Consulta el [protocolo de experiencia distintiva](skills/elevum/references/signature-experience.md).

## Publicación y contribuciones

[Guía para publicar en GitHub](docs/publish.es.md) · [Contribuir](CONTRIBUTING.md) · [Licencia MIT](LICENSE) · [Créditos](docs/credits.md). Ambos archivos LICENSE usan el identificador Jxs55 como titular provisional; verifica los derechos y el titular antes de publicar. No hay afiliación ni aval de Awwwards.

Elevum también exige coherencia de sizing y espaciado, feedback en los controles, adaptación del lenguaje visual al contenido y búsqueda de skills técnicas pertinentes sin instalación automática. Si te resulta útil, [dale una estrella en GitHub](https://github.com/Jxs55/elevum) o comparte tus resultados. Creado y mantenido por [Jxs55](https://github.com/Jxs55).
