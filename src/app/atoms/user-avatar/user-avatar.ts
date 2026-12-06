import { Component, computed, input } from '@angular/core';

export type AvatarSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-user-avatar',
  template: `
    @if (src()) {
      <img class="avatar" [class]="sizeClass()" [src]="src()" [alt]="label()" />
    } @else {
      <span
        class="avatar"
        [class]="sizeClass()"
        role="img"
        [attr.aria-label]="label()"
        >{{ initials() }}</span
      >
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      line-height: 0;
    }
  `,
})
export class UserAvatar {
  readonly initials = input('??');
  readonly label = input.required<string>();
  readonly src = input<string | null>(null);
  readonly size = input<AvatarSize>('md');
  readonly online = input(false);

  protected readonly sizeClass = computed(() => {
    const size = this.size() === 'md' ? '' : `avatar-${this.size()}`;
    return [size, this.online() ? 'avatar-online' : ''].filter(Boolean).join(' ');
  });
}
