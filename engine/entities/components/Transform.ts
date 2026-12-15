import { Component } from './Component';
import { Vector3 } from '@babylonjs/core';

export class Transform extends Component {
  public position: Vector3 = new Vector3(0, 0, 0);
  public rotation: Vector3 = new Vector3(0, 0, 0);
  public scale: Vector3 = new Vector3(1, 1, 1);

  constructor(position?: Vector3, rotation?: Vector3, scale?: Vector3) {
    super();
    if (position) this.position = position;
    if (rotation) this.rotation = rotation;
    if (scale) this.scale = scale;
  }

  update(deltaTime: number): void {
    // Transform updates are handled by the entity system
  }

  setPosition(x: number, y: number, z: number): void {
    this.position = new Vector3(x, y, z);
  }

  setRotation(x: number, y: number, z: number): void {
    this.rotation = new Vector3(x, y, z);
  }

  setScale(x: number, y: number, z: number): void {
    this.scale = new Vector3(x, y, z);
  }

  translate(x: number, y: number, z: number): void {
    this.position.addInPlace(new Vector3(x, y, z));
  }

  rotate(x: number, y: number, z: number): void {
    this.rotation.addInPlace(new Vector3(x, y, z));
  }
}