import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const crearModelo = (scene, arrTexturas) => {
  const loader = new GLTFLoader();
  const estado = { mixer: null, cambiarTextura: null };

  loader.load(
    '../../public/models/Tiburoncin.glb',
    (gltf) => {
      console.log(gltf);
      scene.add(gltf.scene);
      // * Mixer para animaciones
      estado.mixer = new THREE.AnimationMixer(gltf.scene);
      // * Animaciones
      if (gltf.animations.length > 0) {
        const action = estado.mixer.clipAction(gltf.animations[1]);
        action.play();
      }

      let faceMesh = null;
      let bodyMesh = null;

      // Buscamos las mallas por su nombre exacto
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          if (child.name === 'Face_B') {
            faceMesh = child;
          }
          if (child.name === 'Body_B') {
            bodyMesh = child;
          }
        }
      });
    },
    () => {
      // console.log('progress');
    },
    (error) => {
      console.log('Error cargando el modelo:', error);
    },
  );

  return estado;
};
