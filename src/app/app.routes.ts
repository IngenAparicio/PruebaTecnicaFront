import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/registro/pages/registro-list/registro-list.component').then(
        (component) => component.RegistroListComponent
      )
  },
  {
    path: 'pagina-2',
    loadComponent: () =>
      import('./features/empty-page/empty-page.component').then(
        (component) => component.EmptyPageComponent
      ),
    data: { title: 'Pagina 2' }
  },
  {
    path: 'pagina-3',
    loadComponent: () =>
      import('./features/empty-page/empty-page.component').then(
        (component) => component.EmptyPageComponent
      ),
    data: { title: 'Pagina 3' }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
