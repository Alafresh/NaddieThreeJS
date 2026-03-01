import * as THREE from 'three';
import gui from '../utils/debug';

export const createLights = (scene) => {
  // Plano Hay que moverlo
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshPhongMaterial({ color: 0xcbcbcb, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  scene.add(mesh);

  scene.background = new THREE.Color(0xe0e0e0);
  scene.fog = new THREE.Fog(0xe0e0e0, 20, 100);

  // * Lights

  // Directional Light
  const directionalLight = new THREE.DirectionalLight(0xfff5eb, 2);
  directionalLight.position.set(-3, 2, 0);
  scene.add(directionalLight);
  // Directional Helper
  const directionalLightHelper = new THREE.DirectionalLightHelper(
    directionalLight,
    0.5,
  );
  scene.add(directionalLightHelper);

  // Hemisphere Light
  const hemisphereLight = new THREE.HemisphereLight(0x3399ff, 0xffc280, 2);
  hemisphereLight.position.set(0, 3, 0);
  scene.add(hemisphereLight);
  // Hemisphere Helper
  const hemisphereLightHelper = new THREE.HemisphereLightHelper(
    hemisphereLight,
    0.5,
  );
  scene.add(hemisphereLightHelper);

  // Point Light
  const pointLight = new THREE.PointLight(0xff9000, 50, 50);
  pointLight.position.set(0, 4, 0);
  scene.add(pointLight);
  // Point Helper
  const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2);
  scene.add(pointLightHelper);

  // * Funciones GUI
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

  // Intensidad
  hemisphereTweak.add(hemisphereLight, 'intensity').min(1).max(10).step(0.01);

  // Posicion
  const hemispherePosition = hemisphereTweak.addFolder('Posicion');
  hemispherePosition
    .add(hemisphereLight.position, 'x')
    .min(-3)
    .max(3)
    .step(0.01);
  hemispherePosition
    .add(hemisphereLight.position, 'y')
    .min(1)
    .max(5)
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

  // Intensidad
  directionalTweak.add(directionalLight, 'intensity').min(1).max(10).step(0.01);

  // Posicion
  const directionalPosition = directionalTweak.addFolder('Posicion');
  directionalPosition
    .add(directionalLight.position, 'x')
    .min(-3)
    .max(3)
    .step(0.01);
  directionalPosition
    .add(directionalLight.position, 'y')
    .min(1)
    .max(5)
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

  // Intensidad
  pointTweak.add(pointLight, 'intensity').min(1).max(100).step(1);
  pointTweak.add(pointLight, 'distance').min(1).max(100).step(5);

  // Posicion
  const pointPosition = pointTweak.addFolder('Posicion');
  pointPosition.add(pointLight.position, 'x').min(-10).max(10).step(0.01);
  pointPosition.add(pointLight.position, 'y').min(1).max(5).step(0.01);
  pointPosition.add(pointLight.position, 'z').min(-10).max(10).step(0.01);
};
