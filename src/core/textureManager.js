import * as THREE from 'three';
import gui from '../utils/debug';

const textureLoader = new THREE.TextureLoader();

export const cargarTexturas = () => {
  const skinsCargadas = [];

  const skins = [
    {
      cara: '/Textures/DinoCaraAzul.png',
      cuerpo: '/Textures/DinoCuerpoAzul.png',
    },
    {
      cara: '/Textures/DinoCaraCorazones.png',
      cuerpo: '/Textures/DinoCuerpoCorazones.png',
    },
    {
      cara: '/Textures/DinoCaraEnojado.png',
      cuerpo: '/Textures/DinoCuerpoDorado.png',
    },
  ];

  skins.forEach((skin) => {
    // Cargamos la cara
    const texCara = textureLoader.load(skin.cara);
    texCara.flipY = false;
    texCara.colorSpace = THREE.SRGBColorSpace;

    // Cargamos el cuerpo
    const texCuerpo = textureLoader.load(skin.cuerpo);
    texCuerpo.flipY = false;
    texCuerpo.colorSpace = THREE.SRGBColorSpace;

    // Guardamos el objeto ya procesado
    skinsCargadas.push({ cara: texCara, cuerpo: texCuerpo });
  });

  return skinsCargadas;
};
