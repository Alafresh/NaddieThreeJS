import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const crearNumeroDos = (scene) => {
  const loader = new GLTFLoader();

  loader.load(
    '../../public/models/dos.glb',
    (numero) => {
      console.log(numero);
      scene.add(numero.scene.children[0]);
    },
    () => {
      console.log('progress');
    },
    () => {
      console.log('error');
    },
  );
};
