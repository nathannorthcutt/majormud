import { Entity } from '../Entity';

export abstract class Component {
  public entity: Entity | null = null;
  public isActive: boolean = true;

  abstract update(deltaTime: number): void;

  onAdd(): void {
    // Called when component is added to entity
  }

  onRemove(): void {
    // Called when component is removed from entity
  }

  setActive(active: boolean): void {
    this.isActive = active;
  }
}