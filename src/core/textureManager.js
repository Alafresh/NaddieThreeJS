import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

export const cargarTexturas = () => {
  const skinsCargadas = [];

  const skins = [
    {
      face: '/Textures/DinoCaraAzul.png',
      body: '/Textures/DinoCuerpoAzul.png',
    },
    {
      face: '/Textures/DinoCaraCorazones.png',
      body: '/Textures/DinoCuerpoCorazones.png',
    },
    {
      face: '/Textures/DinoCaraEnojado.png',
      body: '/Textures/DinoCuerpoDorado.png',
    },
  ];

  skins.forEach((skin) => {
    // Cargamos la cara
    const texCara = textureLoader.load(skin.face);
    texCara.flipY = false;
    texCara.colorSpace = THREE.SRGBColorSpace;

    // Cargamos el cuerpo
    const texCuerpo = textureLoader.load(skin.body);
    texCuerpo.flipY = false;
    texCuerpo.colorSpace = THREE.SRGBColorSpace;

    // Guardamos el objeto ya procesado
    skinsCargadas.push({ face: texCara, body: texCuerpo });
  });

  return skinsCargadas;
};
