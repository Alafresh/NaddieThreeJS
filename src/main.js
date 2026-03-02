import './style.css';
import { initCore } from './core/config.js';
import { crearModelo } from './level/model.js';
import { createLights } from './level/lights.js';
import {
  cargarTexturasDinoShark,
  cargarTexturasSkybox,
} from './core/textureManager.js';
import * as THREE from 'three';

// Setup
const canvas = document.querySelector('canvas.webgl');
const { scene, camera, renderer, controls } = initCore(canvas);

let timer = new THREE.Timer();
timer.connect(document);

const textures = cargarTexturasDinoShark();

let estadoModelo = crearModelo(scene, textures);

createLights(scene, cargarTexturasSkybox());

// Animation Loop
const tick = () => {
  timer.update();
  const dt = timer.getDelta();
  controls.update();
  renderer.render(scene, camera);

  if (estadoModelo.mixer !== null) {
    estadoModelo.mixer.update(dt);
  }

  window.requestAnimationFrame(tick);
};

tick();
