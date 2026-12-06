import { Component, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-search-field',
  imports: [Icon],
  template: `
    <label class="input input-sm search-field">
      <app-icon name="search" size="sm" />
      <input
        type="search"
        [placeholder]="placeholder()"
        [attr.aria-label]="label()"
        [value]="value()"
        (input)="onInput($event)"
      />
    </label>
  `,
  styles: `
    :host {
      display: block;
      min-inline-size: 12rem;
    }

    .search-field {
      background: color-mix(in oklch, var(--color-base-100) 80%, transparent);
    }
  `,
})
export class SearchField {
  readonly placeholder = input('Search here');
  readonly label = input('Search');
  readonly value = model('');

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}
