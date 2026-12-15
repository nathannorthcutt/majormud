export class TimeSystem {
  private lastTime: number = 0;
  private deltaTime: number = 0;
  private gameTime: number = 0;

  getDeltaTime(): number {
    const currentTime = performance.now();
    this.deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;
    this.gameTime += this.deltaTime;
    return this.deltaTime;
  }

  getGameTime(): number {
    return this.gameTime;
  }

  reset(): void {
    this.lastTime = performance.now();
    this.deltaTime = 0;
    this.gameTime = 0;
  }
}
