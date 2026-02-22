# Análisis del Proyecto

## Visión General
Este repositorio contiene una aplicación de autoevaluación para planes de negocio basada en la metodología NAVES de INALDE Business School. La aplicación está diseñada como una Single Page Application (SPA) moderna, enfocada en la experiencia de usuario y la retroalimentación inmediata.

## Arquitectura y Tecnologías
El proyecto utiliza una pila tecnológica moderna centrada en React y TypeScript:

*   **Frontend**: React 19 (con Hooks y Componentes Funcionales).
*   **Build Tool**: Vite 6.2.0 (rápido desarrollo y compilación optimizada).
*   **Estilos**: Tailwind CSS 4.1.14 (utilidades CSS) con soporte para `@tailwindcss/vite`.
*   **Animaciones**: Framer Motion (para transiciones suaves y UI interactiva).
*   **Iconos**: Lucide React.
*   **Backend / Servidor**: Express (servidor ligero para archivos estáticos y proxy en desarrollo/producción).
*   **IA**: Integración con Google Gemini (`@google/genai`) para generar recomendaciones personalizadas.

## Estado de la Funcionalidad

### 1. Navegación y Estructura
-   La aplicación cuenta con una barra lateral (Sidebar) colapsable y pestañas claras para navegar entre las secciones de evaluación (Inicio, Business Plan, Finanzas, Mercado, Resultados).
-   La navegación es fluida y mantiene el estado de la aplicación.

### 2. Evaluación
-   Las preguntas de evaluación se cargan dinámicamente desde `src/data/questions.ts`, lo que facilita la actualización del contenido sin tocar la lógica de la UI.
-   Cada pregunta permite responder "Sí", "Parcialmente" o "No", y adjuntar una URL de evidencia.
-   Validación de URLs: El componente `EvaluationSection` valida el formato de enlaces a servicios de almacenamiento en la nube (Drive, Dropbox, OneDrive) y URLs genéricas.

### 3. Persistencia de Datos
-   **Local**: La aplicación permite guardar el progreso manualmente descargando un archivo JSON (`Avance_NAVES_YYYY-MM-DD.json`) y cargándolo posteriormente.
-   **No Persistente en Servidor**: Actualmente no hay una base de datos conectada ni endpoints API para guardar el progreso en la nube. Los datos viven en la memoria del navegador durante la sesión.

### 4. Integración con IA (Gemini)
-   La funcionalidad de "Consultor IA" en la sección de Resultados envía un resumen de las respuestas a la API de Google Gemini.
-   Genera un análisis cualitativo con fortalezas, áreas críticas y recomendaciones.
-   Depende de la configuración correcta de la variable de entorno `GEMINI_API_KEY`.

### 5. Reportes
-   Generación de reporte en formato JSON descargable.
-   Visualización de KPIs y puntajes en tiempo real con gráficos circulares y barras de progreso.

## Calidad del Código
-   **Modularidad**: El código está bien organizado en componentes (`components/`), datos (`data/`) y utilidades (`lib/`).
-   **Tipado**: Uso consistente de TypeScript (`UserResponse`, `EvaluationOption`, interfaces de preguntas) para asegurar la integridad de los datos.
-   **Limpio**: Componentes funcionales claros, uso de constantes y separación de responsabilidades.
-   **UI/UX**: Interfaz pulida, responsive y con feedback visual claro para el usuario.

## Áreas de Mejora Sugeridas

1.  **Persistencia Automática**:
    -   Implementar guardado automático en `localStorage` para evitar pérdida de datos accidental al recargar la página.
2.  **Validación de Formularios**:
    -   Mejorar la validación de URLs para ser más robusta o flexible según necesidades.
3.  **Tests**:
    -   No se encontraron pruebas unitarias ni de integración configuradas. Sería recomendable añadir tests (Vitest/Jest) para la lógica de cálculo de puntajes y componentes críticos.
4.  **Manejo de Errores IA**:
    -   Aunque hay un `try/catch`, se podría mejorar la experiencia de usuario si la API key falta o es inválida, guiando al usuario sobre cómo configurarla.
5.  **Variables de Entorno**:
    -   La configuración actual expone `process.env` en el cliente. Asegurar que las claves sensibles se manejen adecuadamente (aunque para una demo con `GEMINI_API_KEY` en cliente es aceptable si se restringe el origen).

## Conclusión
La aplicación se encuentra en un estado funcional sólido, lista para ser usada como herramienta de autoevaluación local o demo. La base de código es mantenible y escalable para futuras características.
