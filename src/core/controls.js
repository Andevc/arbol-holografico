// src/core/controls.js
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

/**
 * CONTROLES DE CÁMARA
 * Permite rotar, hacer zoom y mover la cámara
 */

export class CameraControls {
  constructor(camera, domElement) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, domElement);
    
    this.init();
  }

  init() {
    // Configuración de OrbitControls
    this.controls.enableDamping = true; // Suaviza el movimiento
    this.controls.dampingFactor = 0.05;
    
    this.controls.enableZoom = true;
    this.controls.zoomSpeed = 0.8;
    this.controls.minDistance = 5; // No acercarse demasiado
    this.controls.maxDistance = 25; // No alejarse demasiado
    
    this.controls.enablePan = false; // Desactivar paneo (solo rotar)
    
    this.controls.maxPolarAngle = Math.PI * 0.8; // No permitir que pase por debajo
    this.controls.minPolarAngle = Math.PI * 0.1; // No permitir ver desde muy arriba
    
    // Auto-rotación (se puede activar/desactivar)
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.5;
    
    // Target (punto al que mira)
    this.controls.target.set(0, 2, 0);
  }

  // Activar/desactivar auto-rotación
  toggleAutoRotate() {
    this.controls.autoRotate = !this.controls.autoRotate;
  }

  // Reset a posición inicial
  reset() {
    this.camera.position.set(0, 5, 12);
    this.controls.target.set(0, 2, 0);
    this.controls.update();
  }

  // Actualizar (debe llamarse en cada frame)
  update() {
    this.controls.update();
  }

  dispose() {
    this.controls.dispose();
  }
}