import { UI_TEXT } from '../../core/constants';

export interface ControlCallbacks {
  onGenerateShape(): void;
  onExportPDF(): void;
}

export function createControls(callbacks: ControlCallbacks): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.className = 'toolbar';

  const generateButton = document.createElement('button');
  generateButton.type = 'button';
  generateButton.innerHTML = `<span class="button-icon">✦</span><span>${UI_TEXT.generate}</span>`;
  generateButton.addEventListener('click', callbacks.onGenerateShape);

  const exportButton = document.createElement('button');
  exportButton.type = 'button';
  exportButton.className = 'primary';
  exportButton.innerHTML = `<span>${UI_TEXT.exportPdf}</span><span class="button-icon">↗</span>`;
  exportButton.addEventListener('click', callbacks.onExportPDF);

  wrapper.append(generateButton, exportButton);
  return wrapper;
}
