import { Component, input, output } from '@angular/core';
import { Icon } from '../../atoms/icon/icon';
import { SearchField } from '../../atoms/search-field/search-field';

@Component({
  selector: 'app-topbar',
  imports: [Icon, SearchField],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar {
  readonly title = input('Dashboard');
  readonly crumbs = input<{ label: string; href?: string }[]>([
    { label: 'Home', href: '/' },
    { label: 'Dashboard' },
  ]);
  readonly menuToggle = output<void>();
}
