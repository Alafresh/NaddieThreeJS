import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { cargarTexturas } from '../core/textureManager';
import gui from '../utils/debug';

export const crearModelo = (scene) => {
  const loader = new GLTFLoader();

  const estado = { mixer: null };

  const dinoMaterials = { face: null, body: null };

  const misSkins = cargarTexturas();

  const faceTextures = misSkins.map((s) => s.face);
  const bodyTextures = misSkins.map((s) => s.body);

  const dinoTextureOptions = { Normal: 0, Corazones: 1, Enojado: 2 };
  const dinoAnimationOptions = { Eat: 0, Happy: 1, Idle: 2, Jump: 3, Run: 4 };

  let animations = [];
  let currentAction = null;

  // * Funciones GUI
  const modelParams = {
    faceIndex: 0,
    bodyIndex: 0,
    animIndex: 2,

    faceUpdate: () => {
      if (dinoMaterials.face) {
        dinoMaterials.face.map = faceTextures[modelParams.faceIndex];
        dinoMaterials.face.needsUpdate = true;
      }
    },

    bodyUpdate: () => {
      if (dinoMaterials.body) {
        dinoMaterials.body.map = bodyTextures[modelParams.bodyIndex];
        dinoMaterials.body.needsUpdate = true;
      }
    },

    animUpdate: () => {
      if (!estado.mixer || animations.length === 0) return;

      const nextClip = animations[modelParams.animIndex];
      const nextAction = estado.mixer.clipAction(nextClip);

      if (currentAction && currentAction !== nextAction) {
        nextAction.reset().fadeIn(0.5).play();
        currentAction.fadeOut(0.5);
      } else if (!currentAction) {
        nextAction.play();
      }

      currentAction = nextAction;
    },
  };
  // * Debug GUI
  const modelTweaks = gui.addFolder('Ajustes Modelo');
  // * Ajuste Texturas
  const textureTweaks = modelTweaks.addFolder('Texturas');

  textureTweaks
    .add(modelParams, 'faceIndex')
    .options(dinoTextureOptions)
    .name('Cara')
    .onChange(() => modelParams.faceUpdate());

  textureTweaks
    .add(modelParams, 'bodyIndex')
    .options(dinoTextureOptions)
    .name('Cuerpo')
    .onChange(() => modelParams.bodyUpdate());

  // * Ajuste Animaciones
  const animTweaks = modelTweaks.addFolder('Animaciones');

  animTweaks
    .add(modelParams, 'animIndex')
    .options(dinoAnimationOptions)
    .name('Estado')
    .onChange(() => modelParams.animUpdate());

  // * Carga De Modelos y Obtener Materiales
  loader.load(
    '/models/AnimTiburonConPiel.glb',
    (gltf) => {
      console.log(gltf);
      scene.add(gltf.scene);
      // Mixer para animaciones
      estado.mixer = new THREE.AnimationMixer(gltf.scene);

      animations = gltf.animations;
      // Animaciones
      if (animations.length > 0) {
        // const action = estado.mixer.clipAction(gltf.animations[2]);
        // action.play();
        modelParams.animUpdate();
      }

      gltf.scene.traverse((node) => {
        if (node.isMesh) {
          // Obtener materiales
          const materials = Array.isArray(node.material)
            ? node.material
            : [node.material];

          materials.forEach((mat) => {
            if (mat.name.includes('M_Face_01')) {
              //console.log(`Material: ${mat.name} | Textura: ${mat.map.name}`);
              dinoMaterials.face = mat;
            }
            if (mat.name.includes('M_Dino_Shark_00')) {
              dinoMaterials.body = mat;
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
