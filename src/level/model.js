import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { cargarTexturas } from '../core/textureManager';

export const crearModelo = (scene) => {
  const loader = new GLTFLoader();
  const estado = { mixer: null, cambiarTextura: null };
  const misSkins = cargarTexturas();

  const skinActual = misSkins[1];

  // * Funciones GUI

  // * Carga De Modelos y Texturas
  loader.load(
    '/models/AnimTiburonConPiel.glb',
    (gltf) => {
      console.log(gltf);
      scene.add(gltf.scene);
      // Mixer para animaciones
      estado.mixer = new THREE.AnimationMixer(gltf.scene);
      // Animaciones
      if (gltf.animations.length > 0) {
        const action = estado.mixer.clipAction(gltf.animations[2]);
        action.play();
      }

      gltf.scene.traverse((node) => {
        if (node.isMesh) {
          // Un mesh puede tener uno o varios materiales
          const materials = Array.isArray(node.material)
            ? node.material
            : [node.material];

          materials.forEach((mat) => {
            if (mat.name.includes('M_Face_01')) {
              console.log(`Material: ${mat.name} | Textura: ${mat.map.name}`);
              mat.map = skinActual.cara;
              mat.needsUpdate = true;
            }
            if (mat.name.includes('M_Dino_Shark_00')) {
              mat.map = skinActual.cuerpo;
              mat.needsUpdate = true;
            }
          });
        }
      });
    },
    () => {
      // console.log('progress');
    },
    (error) => {
      console.log('Error cargando..:', error);
    },
  );

  return estado;
};
