import { Component } from './components/Component';

export class Entity {
  public id: string;
  public components: Map<string, Component> = new Map();
  public isActive: boolean = true;

  constructor(id: string) {
    this.id = id;
  }

  addComponent<T extends Component>(component: T): T {
    this.components.set(component.constructor.name, component);
    component.entity = this;
    return component;
  }

  getComponent<T extends Component>(componentName: string): T | undefined {
    return this.components.get(componentName) as T;
  }

  removeComponent(componentName: string): void {
    const component = this.components.get(componentName);
    if (component) {
      component.onRemove();
      this.components.delete(componentName);
    }
  }

  update(deltaTime: number): void {
    if (!this.isActive) return;
    
    this.components.forEach(component => {
      if (component.isActive) {
        component.update(deltaTime);
      }
    });
  }

  destroy(): void {
    this.components.forEach(component => {
      component.onRemove();
    });
    this.components.clear();
    this.isActive = false;
  }
}