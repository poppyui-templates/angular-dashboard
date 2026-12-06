import { Component, input } from '@angular/core';
import { ProgressBar, ProgressTone } from '../../atoms/progress-bar/progress-bar';
import { UserAvatar } from '../../atoms/user-avatar/user-avatar';

export interface ProjectMember {
  initials: string;
  label: string;
}

export interface ProjectRow {
  company: string;
  logo: string;
  logoTone: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'neutral';
  members: ProjectMember[];
  budget: string;
  completion: number;
  progressTone: ProgressTone;
}

@Component({
  selector: 'app-projects-table',
  imports: [ProgressBar, UserAvatar],
  templateUrl: './projects-table.html',
  styleUrl: './projects-table.css',
})
export class ProjectsTable {
  readonly title = input('Projects');
  readonly caption = input('30 done this month');
  readonly rows = input.required<ProjectRow[]>();
}
