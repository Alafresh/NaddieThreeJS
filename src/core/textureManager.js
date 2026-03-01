import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

export const cargarTexturas = () => {
  const skinsCargadas = [];

  const skins = [
    {
      cara: '/public/Textures/DinoCaraAzul.png',
      cuerpo: '/public/Textures/DinoCuerpoAzul.png',
    },
    {
      cara: '/public/Textures/DinoCaraCorazones.png',
      cuerpo: '/public/Textures/DinoCuerpoCorazones.png',
    },
    {
      cara: '/public/Textures/DinoCaraEnojado.png',
      cuerpo: '/public/Textures/DinoCuerpoDorado.png',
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
