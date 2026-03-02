# Prueba Técnica - Naddie | Experiencia Web 3D 🦈

Este repositorio contiene el código fuente de la prueba técnica desarrollada para **Naddie**. Es una aplicación gráfica interactiva construida para la web, enfocada en el rendimiento en tiempo real y la manipulación de gráficos 3D directamente en el navegador.

🌐 **[Ver Despliegue en Vivo (Vercel)](https://naddie-three-js.vercel.app/)**

## 🛠 Tecnologías Utilizadas

- **[Three.js](https://threejs.org/):** Motor principal para la renderización de gráficos 3D mediante WebGL.
- **[Vite](https://vitejs.dev/):** Empaquetador y entorno de desarrollo. Elegido por su rapidez en la compilación y excelente integración con módulos modernos de JavaScript.
- **[lil-gui](https://lil-gui.georgealways.com/):** Interfaz gráfica de usuario (GUI) ligera y fluida para la depuración y control dinámico de las variables de la escena en tiempo real.

## ⚙️ Pipeline 3D y Optimización

Para garantizar que la aplicación mantenga un alto rendimiento (FPS estables) y tiempos de carga reducidos, se implementó el siguiente flujo de trabajo para los modelos 3D:

1.  **Procesamiento en Blender:** Los modelos originales se obtuvieron en formato `.fbx`.
2.  **Agrupación de Animaciones:** Se importaron a Blender para organizar los _Action Tracks_ y agrupar todas las animaciones nativas en un solo archivo.
3.  **Exportación Web-Ready:** El modelo final fue exportado al formato estándar web **`.glb` (GLTF Binario)**, asegurando que las mallas, materiales y animaciones estuvieran empaquetados de la forma más ligera y eficiente posible para su consumo asíncrono en Three.js.

## 🎨 Assets y Créditos

Todos los recursos visuales utilizados en este proyecto pertenecen a sus respectivos creadores y fueron integrados con fines demostrativos para esta prueba técnica:

- **Skybox:** [Blue Sky Skybox Pack](https://jettelly.com/game-assets/blue-sky-skybox-pack) por Jettelly.
- **Modelo 3D (Personaje):** [Dino Shark](https://assetstore.unity.com/packages/3d/characters/creatures/dino-shark-211520) (Unity Asset Store).
- **Texturas del Entorno:** [Stylized Terrain Textures](https://assetstore.unity.com/packages/2d/textures-materials/nature/stylized-terrain-textures-256492) (Unity Asset Store).

## 🚀 Instalación y Ejecución Local

Si deseas correr este proyecto en tu máquina local, sigue estos pasos:

1. Clona este repositorio:

   ```bash
   git clone https://github.com/Alafresh/NaddieThreeJS/tree/main

   ```

2. Navega al directorio del Proyecto:

   ```bash
   cd NaddieThreeJS
   ```

3. Instalar dependencias:

   ```bash
   npm i
   ```

4. Iniciar el servidor local:
   ```bash
   npm run dev
   ```
