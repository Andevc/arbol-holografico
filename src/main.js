// src/main.js
import { SceneManager } from './core/scene.js';
import { CameraControls } from './core/controls.js';

/**
 * PUNTO DE ENTRADA PRINCIPAL
 * Aquí orquestamos todo el proyecto
 */

class App {
  constructor() {
    // Obtener contenedor
    this.container = document.getElementById('canvas-container');
    
    // Inicializar managers
    this.sceneManager = null;
    this.cameraControls = null;
    
    // Clock para animaciones
    this.clock = new THREE.Clock();
    
    this.init();
  }

  init() {
    // 1. Crear escena
    this.sceneManager = new SceneManager(this.container);
    
    // 2. Crear controles
    this.cameraControls = new CameraControls(
      this.sceneManager.camera,
      this.sceneManager.renderer.domElement
    );

    // 3. Agregar un cubo de prueba (temporal)
    this.addTestCube();

    // 4. Iniciar loop de animación
    this.animate();

    // 5. Setup UI básico
    this.setupUI();

    console.log('✅ App inicializada correctamente');
  }

  // Cubo de prueba para verificar que todo funciona
  addTestCube() {
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ffff,
      wireframe: true
    });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.y = 2;
    this.sceneManager.scene.add(cube);
    
    console.log('✅ Cubo de prueba agregado');
  }

  setupUI() {
    // Manejar atajos de teclado básicos
    window.addEventListener('keydown', (e) => {
      switch(e.key.toLowerCase()) {
        case 'r':
          this.cameraControls.reset();
          console.log('🔄 Cámara reseteada');
          break;
        case 'p':
          this.cameraControls.toggleAutoRotate();
          console.log('🔄 Auto-rotación toggled');
          break;
        case 'h':
          this.toggleUI();
          break;
      }
    });
  }

  toggleUI() {
    const overlay = document.getElementById('ui-overlay');
    overlay.classList.toggle('hidden');
  }

  // Loop de animación
  animate() {
    requestAnimationFrame(() => this.animate());

    const time = this.clock.getElapsedTime();

    // Actualizar controles
    this.cameraControls.update();

    // Actualizar luces
    this.sceneManager.updateLights(time);

    // Renderizar escena
    this.sceneManager.render();
  }
}

// Iniciar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new App();
});