import { Component, computed, input } from '@angular/core';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'app-icon',
  template: `<span [class]="classes()" aria-hidden="true"></span>`,
  styles: `
    :host {
      display: inline-flex;
      line-height: 0;
    }
  `,
})
export class Icon {
  readonly name = input.required<string>();
  readonly size = input<IconSize>('md');

  protected readonly classes = computed(
    () => `icon icon-${this.name()} icon-${this.size()}`,
  );
}
