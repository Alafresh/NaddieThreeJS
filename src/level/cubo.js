import * as THREE from 'three';
import gui from '../utils/debug.js';

export const createCube = (scene) => {
  const debugObject = { color: '#ffae00', subdivision: 2 };

  const geometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
  const material = new THREE.MeshStandardMaterial({
    color: debugObject.color,
    wireframe: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  // Debug
  const cubeTweaks = gui.addFolder('cube tweaks');
  cubeTweaks
    .add(mesh.position, 'y')
    .min(-3)
    .max(3)
    .step(0.01)
    .name('elevation');

  cubeTweaks.add(material, 'wireframe');

  cubeTweaks
    .addColor(debugObject, 'color')
    .onChange(() => material.color.set(debugObject.color));

  cubeTweaks
    .add(debugObject, 'subdivision')
    .min(1)
    .max(20)
    .step(1)
    .onFinishChange(() => {
      mesh.geometry.dispose();
      mesh.geometry = new THREE.BoxGeometry(
        1,
        1,
        1,
        debugObject.subdivision,
        debugObject.subdivision,
        debugObject.subdivision,
      );
    });

  return mesh;
};
