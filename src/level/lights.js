import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/Addons.js';
import gui from '../utils/debug';

export const createLights = (scene) => {
  // Plano Hay que moverlo
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2000, 2000),
    new THREE.MeshPhongMaterial({ color: 0xcbcbcb, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  scene.add(mesh);

  scene.background = new THREE.Color(0xe0e0e0);
  scene.fog = new THREE.Fog(0xe0e0e0, 20, 100);

  // * Lights

  // Directional Light
  const directionalLight = new THREE.DirectionalLight(0xfff, 50);
  directionalLight.position.set(-3, 5, 4);
  scene.add(directionalLight);
  // Directional Helper
  const directionalLightHelper = new THREE.DirectionalLightHelper(
    directionalLight,
    0.5,
  );
  scene.add(directionalLightHelper);

  // Hemisphere Light
  const hemisphereLight = new THREE.HemisphereLight(0xff0000, 0x0000ff, 2);
  hemisphereLight.position.set(0, 3, 0);
  scene.add(hemisphereLight);
  // Hemisphere Helper
  const hemisphereLightHelper = new THREE.HemisphereLightHelper(
    hemisphereLight,
    0.5,
  );
  scene.add(hemisphereLightHelper);

  // Point Light
  const pointLight = new THREE.PointLight(0xff9000, 5, 2);
  pointLight.position.set(1, 1, 1);
  scene.add(pointLight);
  // Point Helper
  const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2);
  scene.add(pointLightHelper);

  // * Funciones
  const visibleParams = {
    toggleHemisphereLight: () => {
      hemisphereLight.visible = !hemisphereLight.visible;
      hemisphereLightHelper.visible = !hemisphereLightHelper.visible;
    },
    toggleDirectionalLight: () => {
      directionalLight.visible = !directionalLight.visible;
      directionalLightHelper.visible = !directionalLightHelper.visible;
    },
    togglePointLight: () => {
      pointLight.visible = !pointLight.visible;
      pointLightHelper.visible = !pointLightHelper.visible;
    },
  };

  //* Debug GUI
  const lightsTweak = gui.addFolder('Ajuste de Luces');

  // Hemisphere Light Tweaks
  const hemisphereTweak = lightsTweak.addFolder('Hemisphere Light');

  hemisphereTweak
    .add(visibleParams, 'toggleHemisphereLight')
    .name('Activar / Desactivar ');

  const hemispherePosition = hemisphereTweak.addFolder('Posicion');
  hemispherePosition
    .add(hemisphereLight.position, 'x')
    .min(-3)
    .max(3)
    .step(0.01);
  hemispherePosition
    .add(hemisphereLight.position, 'y')
    .min(-3)
    .max(3)
    .step(0.01);
  hemispherePosition
    .add(hemisphereLight.position, 'z')
    .min(-3)
    .max(3)
    .step(0.01);

  //Directiona Light Tweaks
  const directionalTweak = lightsTweak.addFolder('Directional Light');

  directionalTweak
    .add(visibleParams, 'toggleDirectionalLight')
    .name('Activar / Desactivar ');

  const directionalPosition = directionalTweak.addFolder('Posicion');
  directionalPosition
    .add(directionalLight.position, 'x')
    .min(-3)
    .max(3)
    .step(0.01);
  directionalPosition
    .add(directionalLight.position, 'y')
    .min(-3)
    .max(3)
    .step(0.01);
  directionalPosition
    .add(directionalLight.position, 'z')
    .min(-3)
    .max(3)
    .step(0.01);

  // Point Light Tweaks
  const pointTweak = lightsTweak.addFolder('Point Light');

  pointTweak
    .add(visibleParams, 'togglePointLight')
    .name('Activar / Desactivar ');

  const pointPosition = pointTweak.addFolder('Posicion');
  pointPosition.add(pointLight.position, 'x').min(-3).max(3).step(0.01);
  pointPosition.add(pointLight.position, 'y').min(-3).max(3).step(0.01);
  pointPosition.add(pointLight.position, 'z').min(-3).max(3).step(0.01);
};
