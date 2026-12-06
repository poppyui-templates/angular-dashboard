import { Component, input } from '@angular/core';
import { Icon } from '../../atoms/icon/icon';

export type StatTone = 'neutral' | 'primary' | 'success' | 'danger' | 'info';

@Component({
  selector: 'app-stat-card',
  imports: [Icon],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard {
  readonly title = input.required<string>();
  readonly value = input.required<string>();
  readonly hint = input('');
  readonly icon = input.required<string>();
  readonly tone = input<StatTone>('primary');
}
