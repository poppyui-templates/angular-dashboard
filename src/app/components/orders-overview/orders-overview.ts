import { Component, input } from '@angular/core';
import { Icon } from '../../atoms/icon/icon';

export type OrderTone = 'success' | 'danger' | 'info' | 'warning' | 'primary';

export interface OrderEvent {
  title: string;
  time: string;
  icon: string;
  tone: OrderTone;
}

@Component({
  selector: 'app-orders-overview',
  imports: [Icon],
  templateUrl: './orders-overview.html',
  styleUrl: './orders-overview.css',
})
export class OrdersOverview {
  readonly title = input('Orders overview');
  readonly caption = input('24% this month');
  readonly events = input.required<OrderEvent[]>();
}
