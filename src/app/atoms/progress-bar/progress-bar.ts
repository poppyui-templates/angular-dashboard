import { Component, computed, input } from '@angular/core';

export type ProgressTone =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'info'
  | 'danger';

@Component({
  selector: 'app-progress-bar',
  template: `
    <progress
      class="progress"
      [class]="toneClass()"
      [value]="value()"
      [max]="max()"
      [attr.aria-label]="label()"
    ></progress>
  `,
  styles: `
    :host {
      display: block;
      inline-size: 100%;
    }

    progress {
      inline-size: 100%;
    }
  `,
})
export class ProgressBar {
  readonly value = input(0);
  readonly max = input(100);
  readonly label = input.required<string>();
  readonly tone = input<ProgressTone>('primary');

  protected readonly toneClass = computed(() =>
    this.tone() === 'primary' ? '' : `progress-${this.tone()}`,
  );
}
