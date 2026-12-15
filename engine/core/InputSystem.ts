export class InputSystem {
  private canvas: HTMLCanvasElement;
  private keys: Set<string> = new Set();
  private mousePosition: { x: number; y: number } = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.setupListeners();
  }

  private setupListeners(): void {
    window.addEventListener('keydown', (e) => this.keys.add(e.key));
    window.addEventListener('keyup', (e) => this.keys.delete(e.key));
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mousePosition = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    });
  }

  update(): void {
    // TODO: Process input events
  }

  isKeyDown(key: string): boolean {
    return this.keys.has(key);
  }

  getMousePosition(): { x: number; y: number } {
    return this.mousePosition;
  }
}
