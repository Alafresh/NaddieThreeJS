import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { cargarTexturasGround } from '../core/textureManager.js';

export const initCore = (canvas) => {
  const scene = new THREE.Scene();
  const sizes = { width: window.innerWidth, height: window.innerHeight };

  const camera = new THREE.PerspectiveCamera(
    75,
    sizes.width / sizes.height,
    0.1,
    100,
  );
  camera.position.set(-5, 3, 5);
  scene.add(camera);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  // controls.maxPolarAngle = Math.PI / 2.1;

  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
  });

  const iceTexture = cargarTexturasGround();

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({
      map: iceTexture.map,
      normalMap: iceTexture.normalMap,
      color: 0xffffff, // Blanco para no oscurecer el hielo
      depthWrite: false,
      roughness: 0.1, // Opcional: El hielo suele ser reflectante (valores bajos)
      metalness: 0.1, // Opcional: Un toque de brillo especular
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  scene.add(mesh);

  return { scene, camera, renderer, controls };
};
