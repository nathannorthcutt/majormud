import { Engine, Scene } from '@babylonjs/core';
import { SceneManager } from './SceneManager';
import { EntitySystem } from './EntitySystem';
import { InputSystem } from './InputSystem';
import { TimeSystem } from './TimeSystem';

export class GameEngine {
  private engine: Engine;
  private scene: Scene;
  private sceneManager: SceneManager;
  private entitySystem: EntitySystem;
  private inputSystem: InputSystem;
  private timeSystem: TimeSystem;
  private isRunning: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.engine = new Engine(canvas, true);
    this.scene = new Scene(this.engine);
    
    this.sceneManager = new SceneManager(this.scene);
    this.entitySystem = new EntitySystem();
    this.inputSystem = new InputSystem(canvas);
    this.timeSystem = new TimeSystem();
  }

  start(): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.engine.runRenderLoop(() => {
      const deltaTime = this.timeSystem.getDeltaTime();
      
      this.inputSystem.update();
      this.entitySystem.update(deltaTime);
      this.scene.render();
    });
  }

  stop(): void {
    this.isRunning = false;
    this.engine.stopRenderLoop();
  }

  resize(): void {
    this.engine.resize();
  }

  getScene(): Scene {
    return this.scene;
  }

  getEntitySystem(): EntitySystem {
    return this.entitySystem;
  }

  getInputSystem(): InputSystem {
    return this.inputSystem;
  }

  getTimeSystem(): TimeSystem {
    return this.timeSystem;
  }
}
