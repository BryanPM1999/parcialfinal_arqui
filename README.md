# Cuestionario: Mantenimiento Preventivo en Equipos Informáticos

Aplicación web interactiva desarrollada para la evaluación técnica sobre mantenimiento preventivo de computadoras y portátiles, basada estrictamente en el banco oficial de 55 preguntas estructuradas.

## Características Principales

- **Banco Oficial de 55 Preguntas**: Datos extraídos íntegramente del temario técnico oficial sin invenciones ni modificaciones de contenido.
- **Selección Aleatoria de 30 Preguntas**: Cada intento selecciona 30 preguntas al azar del banco general y distribuye aleatoriamente las opciones de respuesta (A, B, C, D).
- **Retroalimentación Inmediata con Alto Contraste**:
  - Si la respuesta seleccionada es **incorrecta**, se resalta en **color rojo**.
  - La respuesta **correcta** se destaca de inmediato en **color verde**.
- **Explicación Técnica Oficial**: Cada pregunta despliega la justificación técnica oficial inmediatamente después de responder.
- **Calificación y Nota Final**:
  - Puntuación total sobre 30 preguntas.
  - Porcentaje de efectividad.
  - Nota en escala vigesimal o decimal (0.0 a 10.0).
  - Desglose con filtros: Todas, Solo Incorrectas y Solo Correctas.
- **Diseño Responsivo Móvil**:
  - Optimizado para su uso en navegadores móviles (iOS Safari, Android Chrome).
  - Barra superior fija con indicador de avance y barra de progreso.
  - Botones táctiles de gran tamaño adaptados a dedos (touch-friendly).
- **Estilo Técnico y Limpio**:
  - Sin uso de emojis ni stickers.
  - Paleta de colores de alto contraste para máxima legibilidad bajo cualquier condición de luz.

## Estructura del Proyecto

```text
├── index.html       # Estructura semántica de la aplicación web
├── styles.css       # Estilos responsivos y accesibilidad visual
├── questions.js     # Banco de las 55 preguntas con respuestas y explicaciones
├── app.js           # Lógica del cuestionario, aleatoriedad y evaluación
└── README.md        # Documentación del proyecto
```

## Módulos Temáticos Cubiertos

1. **Módulo 1**: Fundamentos de Mantenimiento Preventivo (Preguntas 1 a 10)
2. **Módulo 2**: Seguridad Eléctrica, ESD y Herramientas Técnicas (Preguntas 11 a 20)
3. **Módulo 3**: Limpieza Física Interna y Gestión Térmica (Preguntas 21 a 32)
4. **Módulo 4**: Mantenimiento Preventivo Lógico - Software y SO (Preguntas 33 a 42)
5. **Módulo 5**: Almacenamiento, Respaldo (Backup) y Seguridad Preventiva (Preguntas 43 a 55)

## Cómo Ejecutar el Proyecto

No requiere dependencias ni instalación de servidores externos. Puede abrirse directamente en cualquier navegador:

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/BryanPM1999/parcialfinal_arqui.git
   ```
2. Abrir el archivo `index.html` en el navegador del teléfono móvil o computadora.
