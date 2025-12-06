// src/core/scene.js
import * as THREE from 'three';

/**
 * ESCENA PRINCIPAL
 * Aquí configuramos los elementos base de Three.js
 */

export class SceneManager {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.lights = {};
    
    this.init();
  }

  init() {
    // 1. CREAR ESCENA
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0a15); // Azul oscuro casi negro
    this.scene.fog = new THREE.Fog(0x0a0a15, 15, 40); // Niebla para profundidad

    // 2. CREAR CÁMARA
    this.camera = new THREE.PerspectiveCamera(
      75, // Field of view (ángulo de visión)
      window.innerWidth / window.innerHeight, // Aspect ratio
      0.1, // Near clipping plane
      1000 // Far clipping plane
    );
    this.camera.position.set(0, 5, 12); // Posición inicial
    this.camera.lookAt(0, 0, 0); // Mira al centro

    // 3. CREAR RENDERER
    this.renderer = new THREE.WebGLRenderer({
      antialias: true, // Suaviza los bordes
      alpha: true // Permite transparencia
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Optimización
    this.renderer.shadowMap.enabled = true; // Habilitar sombras
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Agregar canvas al DOM
    this.container.appendChild(this.renderer.domElement);

    // 4. CREAR LUCES
    this.setupLights();

    // 5. HELPERS VISUALES (para desarrollo, se pueden ocultar después)
    this.addHelpers();

    // 6. MANEJAR RESIZE
    window.addEventListener('resize', () => this.onWindowResize());
  }

  setupLights() {
    // Luz ambiental - ilumina todo suavemente
    this.lights.ambient = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(this.lights.ambient);

    // Luz direccional - simula el sol
    this.lights.directional = new THREE.DirectionalLight(0xffffff, 0.5);
    this.lights.directional.position.set(5, 10, 5);
    this.lights.directional.castShadow = true;
    
    // Configurar sombras
    this.lights.directional.shadow.camera.near = 0.1;
    this.lights.directional.shadow.camera.far = 50;
    this.lights.directional.shadow.camera.left = -15;
    this.lights.directional.shadow.camera.right = 15;
    this.lights.directional.shadow.camera.top = 15;
    this.lights.directional.shadow.camera.bottom = -15;
    this.lights.directional.shadow.mapSize.width = 2048;
    this.lights.directional.shadow.mapSize.height = 2048;
    
    this.scene.add(this.lights.directional);

    // Luz de punto 1 - acento azul
    this.lights.point1 = new THREE.PointLight(0x00ffff, 1, 20);
    this.lights.point1.position.set(-5, 5, 5);
    this.scene.add(this.lights.point1);

    // Luz de punto 2 - acento morado
    this.lights.point2 = new THREE.PointLight(0xff00ff, 0.8, 20);
    this.lights.point2.position.set(5, 5, -5);
    this.scene.add(this.lights.point2);

    // Luz hemisférica - simula luz del cielo
    this.lights.hemisphere = new THREE.HemisphereLight(
      0x0066ff, // Color del cielo
      0x002244, // Color del suelo
      0.4
    );
    this.scene.add(this.lights.hemisphere);
  }

  addHelpers() {
    // Grid del suelo - estilo holográfico
    const gridHelper = new THREE.GridHelper(
      30, // Tamaño
      30, // Divisiones
      0x00ffff, // Color principal
      0x004466  // Color secundario
    );
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.2;
    gridHelper.position.y = -0.1;
    this.scene.add(gridHelper);

    // Eje de coordenadas (solo para desarrollo)
    // const axesHelper = new THREE.AxesHelper(5);
    // this.scene.add(axesHelper);
  }

  onWindowResize() {
    // Actualizar cámara
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();

    // Actualizar renderer
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // Método para animar las luces (se llama en el loop)
  updateLights(time) {
    // Pulso sutil en las luces de punto
    this.lights.point1.intensity = 1 + Math.sin(time * 0.5) * 0.3;
    this.lights.point2.intensity = 0.8 + Math.cos(time * 0.7) * 0.2;
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  // Cleanup
  dispose() {
    window.removeEventListener('resize', this.onWindowResize);
    this.renderer.dispose();
  }
}