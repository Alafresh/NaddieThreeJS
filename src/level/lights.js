import * as THREE from 'three';
import { RectAreaLightHelper } from 'three/examples/jsm/Addons.js';

export const createLights = (scene) => {
  const ambientLight = new THREE.AmbientLight(0xffffff, 2);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xfff, 50);
  directionalLight.position.set(1, 0.25, 0);
  scene.add(directionalLight);

  const hemisphereLight = new THREE.HemisphereLight(0xff0000, 0x0000ff, 1);
  scene.add(hemisphereLight);

  const pointLight = new THREE.PointLight(0xff9000, 5, 2);
  pointLight.position.set(1, 1, 1);
  scene.add(pointLight);

  const rectAreaLight = new THREE.RectAreaLight(0x4e00ff, 16, 2, 5);
  rectAreaLight.position.set(0, 0.4, 1.5);
  rectAreaLight.lookAt(new THREE.Vector3());
  scene.add(rectAreaLight);

  const spotLight = new THREE.SpotLight(
    0x78ff00,
    4.5,
    1,
    Math.PI * 0.1,
    0.25,
    1,
  );
  scene.add(spotLight);
  spotLight.target.position.x = -3;
  scene.add(spotLight.target);

  // Helpers
  const hemisphereLightHelper = new THREE.HemisphereLightHelper(
    hemisphereLight,
    0.2,
  );
  scene.add(hemisphereLightHelper);

  const directionalLightHelper = new THREE.DirectionalLightHelper(
    directionalLight,
    0.2,
  );
  scene.add(directionalLightHelper);

  const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2);
  scene.add(pointLightHelper);

  const spotLightHelper = new THREE.SpotLightHelper(spotLight, 0.2);
  scene.add(spotLightHelper);

  window.requestAnimationFrame(() => {
    spotLightHelper.update();
  });

  const rectAreaLightHelper = new RectAreaLightHelper(rectAreaLight);
  scene.add(rectAreaLightHelper);
};
