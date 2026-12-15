export class EntitySystem {
  private entities: Map<string, any> = new Map();
  private nextId: number = 1;

  createEntity(): string {
    const id = `entity_${this.nextId++}`;
    this.entities.set(id, { id });
    return id;
  }

  getEntity(id: string): any {
    return this.entities.get(id);
  }

  removeEntity(id: string): void {
    this.entities.delete(id);
  }

  update(deltaTime: number): void {
    // TODO: Implement entity updates
  }

  getAllEntities(): any[] {
    return Array.from(this.entities.values());
  }
}
