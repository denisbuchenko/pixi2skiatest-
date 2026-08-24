import { applyCanvasBufferSize } from '../core/canvas-display';

export interface AppDOMRefs {
  controlsSlot: HTMLDivElement;
  sliderSlot: HTMLDivElement;
  pixiCanvas: HTMLCanvasElement;
  skiaCanvas: HTMLCanvasElement;
  statusEl: HTMLDivElement;
}

function createEl<T extends keyof HTMLElementTagNameMap>(
  tag: T, className?: string, text?: string, ...children: HTMLElement[]
): HTMLElementTagNameMap[T] {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  if (children.length) el.append(...children);
  return el;
}

function createViewport(title: string, eyebrow: string, className: string): HTMLElement {
  const canvas = document.createElement('canvas');
  applyCanvasBufferSize(canvas);
  return createEl('section', `viewport ${className}`, undefined,
    createEl('div', 'viewport-header', undefined,
      createEl('div', 'viewport-title', undefined,
        createEl('span', 'viewport-eyebrow', eyebrow),
        createEl('h2', undefined, title)
      ),
      createEl('span', 'live-badge', 'Live')
    ),
    createEl('div', 'canvas-frame', undefined, canvas)
  );
}

export function initAppLayout(): AppDOMRefs {
  const root = document.querySelector<HTMLDivElement>('#app');
  if (!root) throw new Error('Root element #app not found');

  const statusEl = createEl('div', 'status', 'Инициализация системы...');

  const appShell = createEl('main', 'app-shell', undefined,
    createEl('header', 'topbar', undefined,
      createEl('div', 'brand', undefined,
        createEl('div', 'brand-mark', 'P/S'),
        createEl('div', undefined, undefined,
          createEl('div', 'kicker', 'Creative rendering lab'),
          createEl('h1', 'title', 'Pixi × Skia Studio')
        )
      ),
      createEl('div', 'toolbar controls-slot')
    ),
    createEl('section', 'hero', undefined,
      createEl('div', 'hero-copy', undefined,
        createEl('span', 'hero-label', 'Dual-engine playground'),
        createEl('h2', undefined, 'One scene. Two renderers.'),
        createEl('p', undefined, 'Compare real-time output, generate unique compositions and export the result to PDF.')
      ),
      createEl('div', 'hero-orbit', undefined,
        createEl('span', 'orbit orbit-one'),
        createEl('span', 'orbit orbit-two'),
        createEl('span', 'orbit-core', '60')
      )
    ),
    createEl('div', 'workspace', undefined,
      createViewport('Pixi.js Canvas', 'WebGL renderer', 'viewport-pixi'),
      createViewport('Skia CanvasKit', 'WASM renderer', 'viewport-skia')
    ),
    createEl('footer', 'footer', undefined,
      createEl('div', 'slider-slot'),
      createEl('div', 'status-wrap', undefined,
        createEl('span', 'status-dot'),
        statusEl
      )
    )
  );

  root.innerHTML = '';
  root.append(appShell);

  return {
    controlsSlot: appShell.querySelector('.controls-slot') as HTMLDivElement,
    sliderSlot: appShell.querySelector('.slider-slot') as HTMLDivElement,
    pixiCanvas: appShell.querySelectorAll('canvas')[0] as HTMLCanvasElement,
    skiaCanvas: appShell.querySelectorAll('canvas')[1] as HTMLCanvasElement,
    statusEl,
  };
}
