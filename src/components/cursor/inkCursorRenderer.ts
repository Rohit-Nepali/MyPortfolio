type Particle = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  radius: number;
  opacity: number;
  age: number;
  lifetime: number;
  phase: number;
  drift: number;
  aspect: number;
  color: number;
};

type BrushStroke = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  controlX: number;
  controlY: number;
  width: number;
  opacity: number;
  diffusion: number;
  age: number;
  lifetime: number;
  edge: number;
};

const MAX_PARTICLES = 18;
const MAX_STROKES = 48;
const EMISSION_INTERVAL = 24;
const MIN_EMISSION_DISTANCE = 3.5;
const PARTICLE_COLORS = [
  { red: 69, green: 68, blue: 61 },
  { red: 113, green: 132, blue: 119 },
  { red: 169, green: 155, blue: 135 },
];
const PROJECT_SELECTOR = '.project-card';
const NATIVE_CURSOR_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]';

export class InkCursorRenderer {
  private readonly context: CanvasRenderingContext2D | null;
  private readonly pointerMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
  private readonly motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  private readonly particles: Particle[] = [];
  private readonly pool: Particle[] = [];
  private readonly strokes: BrushStroke[] = [];
  private readonly strokePool: BrushStroke[] = [];
  private readonly sprites: HTMLCanvasElement[] = [];
  private readonly root = document.documentElement;
  private enabled = false;
  private disposed = false;
  private frameId: number | null = null;
  private previousFrame = 0;
  private lastMoveTime = 0;
  private lastEmissionTime = 0;
  private pointerX = 0;
  private pointerY = 0;
  private smoothedX = 0;
  private smoothedY = 0;
  private lastEmissionX = 0;
  private lastEmissionY = 0;
  private lastDirectionX = 0;
  private lastDirectionY = 0;
  private pointerInside = false;
  private hasPointer = false;
  private hoverTarget = false;
  private hoverAmount = 0;
  private useNativeCursor = false;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;

  private readonly handleEnvironmentChange = () => this.updateEnabled();
  private readonly handleResize = () => this.resize();
  private readonly handleVisibilityChange = () => this.handleVisibility();
  private readonly handleWindowLeave = () => this.handlePointerLeave();
  private readonly handlePointerMove = (event: PointerEvent) => this.onPointerMove(event);
  private readonly handlePointerDown = (event: PointerEvent) => this.onPointerDown(event);

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.context = canvas.getContext('2d');
    if (!this.context || typeof window.PointerEvent === 'undefined') return;

    this.sprites.push(...this.createSprites());
    this.pointerMedia.addEventListener('change', this.handleEnvironmentChange);
    this.motionMedia.addEventListener('change', this.handleEnvironmentChange);
    this.updateEnabled();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.pointerMedia.removeEventListener('change', this.handleEnvironmentChange);
    this.motionMedia.removeEventListener('change', this.handleEnvironmentChange);
    this.disable();
    this.sprites.length = 0;
    this.pool.length = 0;
    this.canvas.width = 0;
    this.canvas.height = 0;
  }

  private createSprites() {
    return PARTICLE_COLORS.map(({ red, green, blue }, index) => {
      const sprite = document.createElement('canvas');
      sprite.width = 64;
      sprite.height = 64;
      const context = sprite.getContext('2d');
      if (!context) return sprite;

      const centerOpacity = [0.22, 0.11, 0.045][index] ?? 0.08;
      const gradient = context.createRadialGradient(32, 32, 1, 32, 32, 32);
      gradient.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${centerOpacity})`);
      gradient.addColorStop(0.48, `rgba(${red}, ${green}, ${blue}, ${centerOpacity * 0.55})`);
      gradient.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
      context.fillStyle = gradient;
      context.fillRect(0, 0, 64, 64);
      return sprite;
    });
  }

  private updateEnabled() {
    if (this.disposed) return;
    const shouldEnable =
      this.pointerMedia.matches &&
      !this.motionMedia.matches &&
      this.context !== null;

    if (shouldEnable === this.enabled) return;
    if (shouldEnable) {
      this.enabled = true;
      window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
      window.addEventListener('pointerleave', this.handleWindowLeave);
      window.addEventListener('blur', this.handleWindowLeave);
      window.addEventListener('resize', this.handleResize, { passive: true });
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
      if (!document.hidden) this.resize();
      return;
    }

    this.disable();
  }

  private disable() {
    if (this.enabled) {
      window.removeEventListener('pointermove', this.handlePointerMove);
      window.removeEventListener('pointerdown', this.handlePointerDown);
      window.removeEventListener('pointerleave', this.handleWindowLeave);
      window.removeEventListener('blur', this.handleWindowLeave);
      window.removeEventListener('resize', this.handleResize);
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }

    this.enabled = false;
    this.pointerInside = false;
    this.hasPointer = false;
    this.lastDirectionX = 0;
    this.lastDirectionY = 0;
    this.hoverTarget = false;
    this.hoverAmount = 0;
    this.cancelFrame();
    this.clearParticles();
    this.clearStrokes();
    this.clearCanvas();
    this.root.classList.remove('ink-cursor-active', 'ink-cursor-native');
  }

  private resize() {
    if (!this.enabled || document.hidden || !this.context) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    if (width === this.width && height === this.height && pixelRatio === this.pixelRatio) return;

    this.width = width;
    this.height = height;
    this.pixelRatio = pixelRatio;
    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    this.requestFrame();
  }

  private onPointerMove(event: PointerEvent) {
    if (!this.enabled || document.hidden || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return;

    const now = performance.now();
    const x = event.clientX;
    const y = event.clientY;
    const previousX = this.pointerX;
    const previousY = this.pointerY;
    const target = event.target instanceof Element ? event.target : null;
    this.pointerInside = true;
    this.pointerX = x;
    this.pointerY = y;
    this.hoverTarget = Boolean(target?.closest(PROJECT_SELECTOR));
    this.setNativeCursor(this.isNativeCursorContext(target));

    if (!this.hasPointer) {
      this.hasPointer = true;
      this.smoothedX = x;
      this.smoothedY = y;
      this.lastDirectionX = 0;
      this.lastDirectionY = 0;
      this.lastMoveTime = now;
      this.lastEmissionTime = now;
      this.lastEmissionX = x;
      this.lastEmissionY = y;
    } else {
      const elapsed = Math.max(now - this.lastMoveTime, 1);
      const speed = Math.min(Math.hypot(x - previousX, y - previousY) / elapsed, 3);
      this.smoothedX += (x - this.smoothedX) * 0.76;
      this.smoothedY += (y - this.smoothedY) * 0.76;
      const dx = this.smoothedX - this.lastEmissionX;
      const dy = this.smoothedY - this.lastEmissionY;
      const distance = Math.hypot(dx, dy);
      if (distance >= MIN_EMISSION_DISTANCE && now - this.lastEmissionTime >= EMISSION_INTERVAL) {
        this.emitStroke(this.lastEmissionX, this.lastEmissionY, this.smoothedX, this.smoothedY, distance, speed);
        this.lastEmissionTime = now;
        this.lastEmissionX = this.smoothedX;
        this.lastEmissionY = this.smoothedY;
      }
      this.lastMoveTime = now;
    }

    this.requestFrame();
  }

  private isNativeCursorContext(target: Element | null) {
    if (!target) return false;
    const selectedText = window.getSelection();
    if (selectedText && !selectedText.isCollapsed) return true;
    if (target.closest(NATIVE_CURSOR_SELECTOR)) return true;
    return window.getComputedStyle(target).cursor === 'text';
  }

  private setNativeCursor(useNativeCursor: boolean) {
    this.useNativeCursor = useNativeCursor;
    this.root.classList.toggle('ink-cursor-native', useNativeCursor);
    this.root.classList.toggle('ink-cursor-active', !useNativeCursor && this.pointerInside);
  }

  private emitStroke(startX: number, startY: number, endX: number, endY: number, distance: number, speed: number) {
    if (this.strokes.length >= MAX_STROKES) return;

    const directionX = (endX - startX) / distance;
    const directionY = (endY - startY) / distance;
    const turn = this.lastDirectionX * directionY - this.lastDirectionY * directionX;
    const bend = Math.max(
      -2.5,
      Math.min(2.5, turn * Math.min(distance * 0.18, 2.2) + (Math.random() - 0.5) * 0.8),
    );
    const speedAmount = Math.min(speed / 1.6, 1);
    const stroke = this.strokePool.pop() ?? {
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      controlX: 0,
      controlY: 0,
      width: 0,
      opacity: 0,
      diffusion: 0,
      age: 0,
      lifetime: 0,
      edge: 0,
    };

    stroke.startX = startX;
    stroke.startY = startY;
    stroke.endX = endX;
    stroke.endY = endY;
    stroke.controlX = (startX + endX) / 2 - directionY * bend;
    stroke.controlY = (startY + endY) / 2 + directionX * bend;
    stroke.width = 1.15 + speedAmount * 1.35;
    stroke.opacity = 0.27 + speedAmount * 0.09;
    stroke.diffusion = 0.22 + speedAmount * 0.1;
    stroke.age = 0;
    stroke.lifetime = 0.42 + speedAmount * 0.16;
    stroke.edge = Math.random() * Math.PI * 2;
    this.strokes.push(stroke);
    this.lastDirectionX = directionX;
    this.lastDirectionY = directionY;
  }

  private addBloomParticle(x: number, y: number, color: number, opacity: number) {
    if (this.particles.length >= MAX_PARTICLES) return;

    const particle = this.pool.pop() ?? {
      x: 0,
      y: 0,
      velocityX: 0,
      velocityY: 0,
      radius: 0,
      opacity: 0,
      age: 0,
      lifetime: 0,
      phase: 0,
      drift: 0,
      aspect: 1,
      color: 0,
    };
    particle.x = x + (Math.random() - 0.5) * 2;
    particle.y = y + (Math.random() - 0.5) * 2;
    particle.velocityX = (Math.random() - 0.5) * 10;
    particle.velocityY = (Math.random() - 0.5) * 10;
    particle.radius = 3.5 + Math.random() * 2;
    particle.opacity = opacity;
    particle.age = 0;
    particle.lifetime = 0.46 + Math.random() * 0.16;
    particle.phase = Math.random() * Math.PI * 2;
    particle.drift = 1.5 + Math.random() * 2;
    particle.aspect = 0.82 + Math.random() * 0.36;
    particle.color = color;
    this.particles.push(particle);
  }

  private onPointerDown(event: PointerEvent) {
    if (!this.enabled || document.hidden || event.button !== 0 ||
      (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return;

    const target = event.target instanceof Element ? event.target : null;
    this.pointerInside = true;
    this.pointerX = event.clientX;
    this.pointerY = event.clientY;
    this.hoverTarget = Boolean(target?.closest(PROJECT_SELECTOR));
    this.setNativeCursor(this.isNativeCursorContext(target));
    const selectedText = window.getSelection();
    if (target?.closest(NATIVE_CURSOR_SELECTOR) || (selectedText && !selectedText.isCollapsed)) return;

    this.addBloomParticle(this.pointerX, this.pointerY, 0, 0.62);
    this.addBloomParticle(this.pointerX, this.pointerY, 1, 0.24);
    this.addBloomParticle(this.pointerX, this.pointerY, 2, 0.07);
    this.requestFrame();
  }

  private requestFrame() {
    if (this.frameId !== null || !this.enabled || document.hidden) return;
    this.frameId = window.requestAnimationFrame(this.animate);
  }

  private readonly animate = (timestamp: number) => {
    this.frameId = null;
    if (!this.enabled || document.hidden || !this.context) return;

    const delta = this.previousFrame === 0
      ? 1 / 60
      : Math.min((timestamp - this.previousFrame) / 1000, 0.05);
    this.previousFrame = timestamp;
    const hoverDifference = this.hoverTarget ? 1 - this.hoverAmount : -this.hoverAmount;
    this.hoverAmount += hoverDifference * (1 - Math.exp(-delta * 7));
    if (Math.abs(hoverDifference) < 0.005) this.hoverAmount = this.hoverTarget ? 1 : 0;

    this.updateParticles(delta);
    this.updateStrokes(delta);
    this.draw();

    if (this.particles.length > 0 || this.strokes.length > 0 || Math.abs(hoverDifference) >= 0.005) {
      this.requestFrame();
    } else {
      this.previousFrame = 0;
    }
  };

  private updateParticles(delta: number) {
    for (let index = this.particles.length - 1; index >= 0; index -= 1) {
      const particle = this.particles[index];
      particle.age += delta;
      if (particle.age >= particle.lifetime) {
        this.particles[index] = this.particles[this.particles.length - 1];
        this.particles.pop();
        if (this.pool.length < MAX_PARTICLES) this.pool.push(particle);
        continue;
      }

      particle.velocityX += Math.sin(particle.age * 3 + particle.phase) * particle.drift * delta;
      particle.velocityY += Math.cos(particle.age * 2.5 + particle.phase) * particle.drift * delta;
      const damping = Math.pow(0.92, delta * 60);
      particle.velocityX *= damping;
      particle.velocityY *= damping;
      particle.x += particle.velocityX * delta;
      particle.y += particle.velocityY * delta;
    }
  }

  private updateStrokes(delta: number) {
    for (let index = this.strokes.length - 1; index >= 0; index -= 1) {
      const stroke = this.strokes[index];
      stroke.age += delta;
      if (stroke.age >= stroke.lifetime) {
        this.strokes[index] = this.strokes[this.strokes.length - 1];
        this.strokes.pop();
        if (this.strokePool.length < MAX_STROKES) this.strokePool.push(stroke);
      }
    }
  }

  private draw() {
    if (!this.context) return;
    this.context.clearRect(0, 0, this.width, this.height);

    for (const stroke of this.strokes) {
      this.drawBrushStroke(stroke);
    }

    for (const particle of this.particles) {
      const progress = particle.age / particle.lifetime;
      const fade = (1 - progress) ** 1.65;
      const radius = particle.radius * (1 + progress * 0.45) * (1 + this.hoverAmount * 0.32);
      this.context.globalAlpha = particle.opacity * fade;
      this.context.drawImage(
        this.sprites[particle.color],
        particle.x - radius,
        particle.y - radius * particle.aspect,
        radius * 2,
        radius * particle.aspect * 2,
      );
    }

    this.context.globalAlpha = 1;
    if (this.pointerInside && !this.useNativeCursor) {
      const coreRadius = 3.2 + this.hoverAmount * 0.45;
      this.context.globalAlpha = 0.82;
      this.context.drawImage(
        this.sprites[0],
        this.pointerX - coreRadius,
        this.pointerY - coreRadius,
        coreRadius * 2,
        coreRadius * 2,
      );
      this.context.globalAlpha = 0.58;
      this.context.beginPath();
      this.context.arc(this.pointerX, this.pointerY, 1.15, 0, Math.PI * 2);
      this.context.fillStyle = 'rgba(69, 68, 61, 0.72)';
      this.context.fill();
      this.context.globalAlpha = 1;
    }
  }

  private drawBrushStroke(stroke: BrushStroke) {
    if (!this.context) return;
    const progress = stroke.age / stroke.lifetime;
    const fade = (1 - progress) ** 1.5;
    const dx = stroke.endX - stroke.startX;
    const dy = stroke.endY - stroke.startY;
    const length = Math.max(Math.hypot(dx, dy), 5);
    const angle = Math.atan2(dy, dx);
    const middleX = stroke.startX * 0.25 + stroke.controlX * 0.5 + stroke.endX * 0.25;
    const middleY = stroke.startY * 0.25 + stroke.controlY * 0.5 + stroke.endY * 0.25;
    const diffusionScale = 1 + this.hoverAmount * 0.24;

    this.context.save();
    this.context.translate(middleX, middleY);
    this.context.rotate(angle);
    this.context.globalAlpha = stroke.diffusion * fade * (1 + this.hoverAmount * 0.22);
    this.context.drawImage(
      this.sprites[0],
      -length * 0.58 * diffusionScale,
      -stroke.width * 1.8 * diffusionScale,
      length * 1.16 * diffusionScale,
      stroke.width * 3.6 * diffusionScale,
    );
    this.context.globalAlpha = stroke.diffusion * fade * 0.12;
    this.context.drawImage(
      this.sprites[1],
      -length * 0.42 * diffusionScale,
      -stroke.width * 1.2 * diffusionScale,
      length * 0.84 * diffusionScale,
      stroke.width * 2.4 * diffusionScale,
    );
    this.context.globalAlpha = stroke.diffusion * fade * 0.035;
    this.context.drawImage(
      this.sprites[2],
      -length * 0.34 * diffusionScale,
      -stroke.width * 0.9 * diffusionScale,
      length * 0.68 * diffusionScale,
      stroke.width * 1.8 * diffusionScale,
    );
    this.context.restore();

    this.context.save();
    this.context.globalAlpha = stroke.opacity * fade * (1 + this.hoverAmount * 0.14);
    this.context.fillStyle = 'rgba(69, 68, 61, 0.78)';
    this.context.beginPath();
    this.traceStrokeSide(stroke, 1, false);
    this.traceStrokeSide(stroke, -1, true);
    this.context.closePath();
    this.context.fill();
    this.context.restore();
  }

  private traceStrokeSide(stroke: BrushStroke, side: number, reverse: boolean) {
    if (!this.context) return;
    const segments = 7;
    const widthScale = 1 + this.hoverAmount * 0.14;

    for (let index = 0; index <= segments; index += 1) {
      const t = reverse ? 1 - index / segments : index / segments;
      const inverse = 1 - t;
      const x =
        inverse * inverse * stroke.startX +
        2 * inverse * t * stroke.controlX +
        t * t * stroke.endX;
      const y =
        inverse * inverse * stroke.startY +
        2 * inverse * t * stroke.controlY +
        t * t * stroke.endY;
      const tangentX = 2 * inverse * (stroke.controlX - stroke.startX) +
        2 * t * (stroke.endX - stroke.controlX);
      const tangentY = 2 * inverse * (stroke.controlY - stroke.startY) +
        2 * t * (stroke.endY - stroke.controlY);
      const tangentLength = Math.max(Math.hypot(tangentX, tangentY), 0.001);
      const taper = 0.12 + 0.88 * Math.sin(Math.PI * t) ** 0.72;
      const unevenEdge = 1 + Math.sin(t * Math.PI * 3 + stroke.edge) * 0.12;
      const halfWidth = stroke.width * widthScale * taper * unevenEdge;
      const edgeX = x - (tangentY / tangentLength) * halfWidth * side;
      const edgeY = y + (tangentX / tangentLength) * halfWidth * side;

      if (index === 0) this.context.moveTo(edgeX, edgeY);
      else this.context.lineTo(edgeX, edgeY);
    }
  }

  private handlePointerLeave() {
    this.pointerInside = false;
    this.hasPointer = false;
    this.lastDirectionX = 0;
    this.lastDirectionY = 0;
    this.hoverTarget = false;
    this.root.classList.remove('ink-cursor-active', 'ink-cursor-native');
    this.useNativeCursor = false;
    this.requestFrame();
  }

  private handleVisibility() {
    if (document.hidden) {
      this.cancelFrame();
      this.previousFrame = 0;
      this.clearParticles();
      this.clearStrokes();
      this.clearCanvas();
      return;
    }
    this.resize();
    this.draw();
    this.requestFrame();
  }

  private cancelFrame() {
    if (this.frameId === null) return;
    window.cancelAnimationFrame(this.frameId);
    this.frameId = null;
    this.previousFrame = 0;
  }

  private clearParticles() {
    for (const particle of this.particles) {
      if (this.pool.length < MAX_PARTICLES) this.pool.push(particle);
    }
    this.particles.length = 0;
  }

  private clearStrokes() {
    for (const stroke of this.strokes) {
      if (this.strokePool.length < MAX_STROKES) this.strokePool.push(stroke);
    }
    this.strokes.length = 0;
  }

  private clearCanvas() {
    if (!this.context) return;
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
}
