import { Component, computed, input } from '@angular/core';
import { Icon } from '../../atoms/icon/icon';

export type ChartKind = 'bar' | 'line';
export type ChartTone = 'primary' | 'success' | 'neutral';

@Component({
  selector: 'app-chart-card',
  imports: [Icon],
  templateUrl: './chart-card.html',
  styleUrl: './chart-card.css',
})
export class ChartCard {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly footer = input('');
  readonly updated = input('');
  readonly kind = input<ChartKind>('bar');
  readonly tone = input<ChartTone>('primary');
  readonly labels = input.required<string[]>();
  readonly values = input.required<number[]>();

  protected readonly max = computed(() => Math.max(...this.values(), 1));

  protected readonly bars = computed(() =>
    this.values().map((value, index) => ({
      label: this.labels()[index] ?? '',
      value,
      height: `${Math.round((value / this.max()) * 100)}%`,
    })),
  );

  protected readonly linePoints = computed(() => {
    const values = this.values();
    if (!values.length) {
      return '';
    }
    const max = this.max();
    const step = values.length === 1 ? 0 : 100 / (values.length - 1);
    return values
      .map((value, index) => {
        const x = index * step;
        const y = 100 - (value / max) * 86 - 7;
        return `${x},${y}`;
      })
      .join(' ');
  });

  protected readonly areaPoints = computed(() => {
    const values = this.values();
    if (!values.length) {
      return '';
    }
    const line = this.linePoints();
    return `0,100 ${line} 100,100`;
  });
}
