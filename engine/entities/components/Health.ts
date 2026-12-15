import { Component } from './Component';

export class Health extends Component {
  public currentHealth: number;
  public maxHealth: number;
  public regenerationRate: number = 1; // HP per second
  public isDead: boolean = false;

  constructor(maxHealth: number, currentHealth?: number) {
    super();
    this.maxHealth = maxHealth;
    this.currentHealth = currentHealth ?? maxHealth;
  }

  update(deltaTime: number): void {
    if (this.isDead) return;

    // Regenerate health over time
    if (this.currentHealth < this.maxHealth) {
      this.currentHealth += this.regenerationRate * deltaTime;
      if (this.currentHealth > this.maxHealth) {
        this.currentHealth = this.maxHealth;
      }
    }
  }

  takeDamage(damage: number): void {
    if (this.isDead) return;

    this.currentHealth -= damage;
    if (this.currentHealth <= 0) {
      this.currentHealth = 0;
      this.die();
    }
  }

  heal(amount: number): void {
    if (this.isDead) return;

    this.currentHealth += amount;
    if (this.currentHealth > this.maxHealth) {
      this.currentHealth = this.maxHealth;
    }
  }

  private die(): void {
    this.isDead = true;
    // TODO: Emit death event
  }

  getHealthPercentage(): number {
    return (this.currentHealth / this.maxHealth) * 100;
  }

  isAlive(): boolean {
    return !this.isDead;
  }
}