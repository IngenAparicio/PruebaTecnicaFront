import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
    MatToolbarModule
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  readonly isSidebarOpen = signal(false);
  readonly navItems: NavItem[] = [
    { label: 'Auditorías', icon: 'dashboard', route: '/' },
    { label: 'Página 2', icon: 'description', route: '/pagina-2' },
    { label: 'Página 3', icon: 'folder_open', route: '/pagina-3' }
  ];

  closeMobileSidebar(): void {
    this.isSidebarOpen.set(false);
  }
}
