# Cuestionarios de Arquitectura de Computadoras

Aplicación web responsiva para estudio y evaluación con dos bancos de preguntas completamente separados:

1. **Cuestionario parcial final** (60 preguntas oficiales)
   - Bloque I: Tipos de Circuitos Integrados y Precauciones en su Manejo
   - Bloque II: Ensamble y Configuración de Unidades de Disco y Tarjetas de Expansión
   - Bloque III: Mantenimiento Correctivo de Computadoras y Diagnóstico Técnico
2. **Laboratorio (no estudiar)** (55 preguntas anteriores)
   - Banco previo sobre Mantenimiento Preventivo en Equipos Informáticos, separado para evitar confusiones.

## Características Principales

- **30 Preguntas Aleatorias por Intento**: Selección aleatoria de 30 preguntas sobre el banco elegido, con rotación inteligente anti-repetición para priorizar las preguntas aún no vistas (el banco de 60 preguntas se cubre al 100% en 2 intentos).
- **Retroalimentación Visual de Alto Contraste**:
  - Respuesta incorrecta marcada en **rojo**.
  - Respuesta correcta marcada en **verde**.
- **Explicación Técnica Oficial**: Se muestra inmediatamente debajo de cada pregunta después de responder.
- **Calificación y Revisión Final**: Nota sobre 30 aciertos, porcentaje, escala de 0.0 a 10.0, barra de cobertura acumulada del banco y filtros (*Todas*, *Solo Incorrectas*, *Solo Correctas*).
- **Diseño Responsivo y Limpio**: Adaptado a navegadores de celular y escritorio, sin emojis ni stickers.

## Estructura del Proyecto

```text
├── index.html           # Estructura de la aplicación y selector de cuestionarios
├── styles.css           # Estilos responsivos de alto contraste
├── questions_final.js   # Banco de 60 preguntas: Cuestionario parcial final
├── questions.js         # Banco de 55 preguntas: Laboratorio (no estudiar)
├── app.js               # Lógica de selección aleatoria, rotación y evaluación
└── README.md            # Documentación del proyecto
```
