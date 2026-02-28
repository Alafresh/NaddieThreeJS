import './style.css';
import { initCore } from './core/config.js';
import { createCube } from './level/cubo.js';
import { crearNumeroDos } from './level/NumeroDos.js';
import { createLights } from './level/lights.js';

// Setup
const canvas = document.querySelector('canvas.webgl');
const { scene, camera, renderer, controls } = initCore(canvas);

crearNumeroDos(scene);
createCube(scene);
createLights(scene);
// Add objects

// Animation Loop
const tick = () => {
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};

tick();
