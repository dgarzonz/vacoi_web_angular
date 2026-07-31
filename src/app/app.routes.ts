import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home.component').then(m => m.HomeComponent), title: 'VACOI | Inicio' },
  { path: 'nosotros', loadComponent: () => import('./pages/about.component').then(m => m.AboutComponent), title: 'VACOI | Nosotros' },
  { path: 'proyectos', loadComponent: () => import('./pages/projects.component').then(m => m.ProjectsComponent), title: 'VACOI | Proyectos' },
  { path: 'proyectos/:id', loadComponent: () => import('./pages/gallery.component').then(m => m.GalleryComponent), title: 'VACOI | Galería' },
  { path: 'contacto', loadComponent: () => import('./pages/contact.component').then(m => m.ContactComponent), title: 'VACOI | Contacto' },
  { path: 'admin', loadComponent: () => import('./pages/admin.component').then(m => m.AdminComponent), title: 'VACOI | Administración' },
  { path: '**', redirectTo: '' }
];
