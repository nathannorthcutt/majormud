import { Scene } from '@babylonjs/core';

export class SceneManager {
  private scene: Scene;
  private currentZone: string | null = null;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  loadZone(zoneId: string): void {
    // TODO: Implement zone loading
    this.currentZone = zoneId;
  }

  unloadZone(): void {
    // TODO: Implement zone unloading
    this.currentZone = null;
  }

  getCurrentZone(): string | null {
    return this.currentZone;
  }
}
