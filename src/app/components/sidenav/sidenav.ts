import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../../atoms/icon/icon';

export interface NavItem {
  label: string;
  icon: string;
  path: string;
}

@Component({
  selector: 'app-sidenav',
  imports: [Icon, RouterLink, RouterLinkActive],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
  host: {
    '[class.is-overlay]': 'overlay()',
  },
})
export class Sidenav {
  readonly brand = input('PoppyUI Dashboard');
  readonly items = input.required<NavItem[]>();
  readonly accountItems = input<NavItem[]>([]);
  /** Keep visible on small screens (e.g. inside a mobile drawer). */
  readonly overlay = input(false);
}
