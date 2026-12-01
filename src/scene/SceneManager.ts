import * as THREE from 'three';

export type FrameCallback = (delta: number, elapsed: number) => void;

export class SceneManager {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly clock = new THREE.Clock();
  private readonly frameCallbacks = new Set<FrameCallback>();
  private rafId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090c14);
    this.scene.fog = new THREE.FogExp2(0x090c14, 0.012);

    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    this.camera = new THREE.PerspectiveCamera(this.computeFov(width, height), width / height, 0.1, 140);
    this.camera.position.set(0, 0, this.computeBaseDistance(width, height));

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;

    this.setupLighting();
    this.bindResize();
  }

  private computeFov(width: number, height: number): number {
    const aspect = width / Math.max(height, 1);
    return aspect < 0.78 ? 50 : 42;
  }

  public computeBaseDistance(width: number, height: number): number {
    const aspect = width / Math.max(height, 1);
    if (aspect < 0.7) return 10.6;
    if (aspect < 1.0) return 9.4;
    return 8.4;
  }

  private setupLighting(): void {
    const ambient = new THREE.AmbientLight(0xffffff, 0.36);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff7ee, 1.05);
    keyLight.position.set(6.5, 8.5, 9.5);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb2ccff, 0.45);
    fillLight.position.set(-7.5, -3.5, 6.0);
    this.scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 0.9, 36, 1.4);
    rimLight.position.set(0, 5.5, -9.5);
    this.scene.add(rimLight);

    const bounceLight = new THREE.PointLight(0xffe0c2, 0.35, 28, 1.5);
    bounceLight.position.set(4.5, -6.0, 4.5);
    this.scene.add(bounceLight);
  }

  private bindResize(): void {
    const handleResize = () => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      this.camera.fov = this.computeFov(width, height);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(width, height, false);
    };

    window.addEventListener('resize', handleResize);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(handleResize);
      this.resizeObserver.observe(document.documentElement);
    }
  }

  onFrame(callback: FrameCallback): () => void {
    this.frameCallbacks.add(callback);
    return () => this.frameCallbacks.delete(callback);
  }

  start(): void {
    if (this.rafId !== null) return;
    this.clock.start();
    const tick = () => {
      this.rafId = requestAnimationFrame(tick);
      const delta = Math.min(this.clock.getDelta(), 0.05);
      const elapsed = this.clock.elapsedTime;
      for (const cb of this.frameCallbacks) {
        cb(delta, elapsed);
      }
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  raycast(
    clientX: number,
    clientY: number,
    targets: THREE.Object3D[],
    recursive = true
  ): THREE.Intersection[] {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return [];
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    return this.raycaster.intersectObjects(targets, recursive);
  }

  dispose(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver?.disconnect();
    this.renderer.dispose();
  }
}