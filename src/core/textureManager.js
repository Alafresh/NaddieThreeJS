import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();
const cubeTextureLoader = new THREE.CubeTextureLoader();

export const cargarTexturasGround = () => {
  const colorTexture = textureLoader.load('/Textures/Ground/Ice_1_Albedo.png');
  const normalTexture = textureLoader.load('/Textures/Ground/Ice_1_Normal.png');

  colorTexture.colorSpace = THREE.SRGBColorSpace;

  colorTexture.wrapS = THREE.RepeatWrapping;
  colorTexture.wrapT = THREE.RepeatWrapping;
  colorTexture.repeat.set(20, 20);

  normalTexture.wrapS = THREE.RepeatWrapping;
  normalTexture.wrapT = THREE.RepeatWrapping;
  normalTexture.repeat.set(20, 20);

  return {
    map: colorTexture,
    normalMap: normalTexture,
  };
};

export const cargarTexturasSkybox = () => {
  const skyboxTexture = cubeTextureLoader.load([
    '/Textures/Skybox/jettelly_no_moon_RIGHT.png',
    '/Textures/Skybox/jettelly_no_moon_LEFT.png',
    '/Textures/Skybox/jettelly_no_moon_UP.png',
    '/Textures/Skybox/jettelly_no_moon_UP.png',
    '/Textures/Skybox/jettelly_no_moon_FRONT.png',
    '/Textures/Skybox/jettelly_no_moon_BACK.png',
  ]);

  // Si quieres que el Skybox reaccione bien a la luz de tu escena
  skyboxTexture.colorSpace = THREE.SRGBColorSpace;
  return skyboxTexture;
};

export const cargarTexturasDinoShark = () => {
  // * Skins Tiburon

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
