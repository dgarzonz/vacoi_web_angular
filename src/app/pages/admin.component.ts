import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContentService } from '../core/content.service';

@Component({
  imports: [ReactiveFormsModule, DatePipe],
  template: `
    <main class="admin-page">
      <section class="page-shell admin-shell">
        <div class="admin-heading"><div><p class="eyebrow">VACOI CMS</p><h1>Administración</h1></div>@if (authenticated()) { <button class="button-outline" (click)="logout()">Cerrar sesión</button> }</div>
        @if (!content.configured) {
          <div class="setup-card"><span>Configuración pendiente</span><h2>Conecta Supabase para activar el panel</h2><p>El sitio público ya funciona con el contenido migrado. Para autenticación, solicitudes y edición dinámica, agrega las credenciales en <code>public/config.js</code> y ejecuta <code>supabase/schema.sql</code>.</p></div>
        } @else if (!authenticated()) {
          <form class="login-card" [formGroup]="loginForm" (ngSubmit)="login()"><h2>Iniciar sesión</h2><label>Correo<input type="email" formControlName="email"></label><label>Contraseña<input type="password" formControlName="password"></label><button class="button-primary" [disabled]="loginForm.invalid || busy()">Entrar →</button>@if (message()) { <p class="form-status error">{{ message() }}</p> }</form>
        } @else {
          <div class="admin-stats"><article><span>Proyectos</span><strong>{{ content.projects().length }}</strong></article><article><span>Solicitudes nuevas</span><strong>{{ unreadCount() }}</strong></article></div>

          <div class="admin-grid">
            <form class="admin-form" [formGroup]="projectForm" (ngSubmit)="createProject()">
              <p class="eyebrow">Nuevo proyecto</p><h2>Publicar proyecto</h2>
              <label>Título<input formControlName="title"></label>
              <label>Categoría<input formControlName="category"></label>
              <label>Descripción<textarea rows="4" formControlName="description"></textarea></label>
              <label>Portada<input type="file" accept="image/*" (change)="selectCover($event)"></label>
              <label>Galería<input type="file" accept="image/*" multiple (change)="selectGallery($event)"></label>
              <button class="button-primary" [disabled]="projectForm.invalid || !coverFile() || busy()">{{ busy() ? 'Publicando…' : 'Publicar →' }}</button>
              @if (message()) { <p class="form-status" [class.error]="hasError()">{{ message() }}</p> }
            </form>

            <div class="admin-list"><p class="eyebrow">Catálogo</p><h2>Proyectos publicados</h2>
              @for (project of content.projects(); track project.id) {
                <article><img [src]="project.coverUrl" [alt]="project.title"><div><strong>{{ project.title }}</strong><span>{{ project.images.length }} imágenes</span></div><button class="danger-button" (click)="removeProject(project.id, project.title)">Eliminar</button></article>
              }
            </div>
          </div>

          <section class="requests-section"><div class="section-heading"><div><p class="eyebrow">Contacto</p><h2>Solicitudes</h2></div></div>
            <div class="requests-list">
              @for (request of content.contactRequests(); track request.id) {
                <article [class.unread]="!request.isRead">
                  <div><strong>{{ request.firstName }} {{ request.paternalSurname }}</strong><span>{{ request.createdAt | date:'medium' }}</span></div>
                  <div><a [href]="'mailto:' + request.email">{{ request.email }}</a><a [href]="'tel:' + request.phone">{{ request.phone }}</a></div>
                  <p>{{ request.message }}</p>
                  <button class="button-outline" (click)="toggleRead(request.id, !request.isRead)">{{ request.isRead ? 'Marcar nueva' : 'Marcar leída' }}</button>
                </article>
              } @empty { <p>No hay solicitudes todavía.</p> }
            </div>
          </section>
        }
      </section>
    </main>
  `
})
export class AdminComponent {
  private readonly fb = inject(FormBuilder);
  readonly content = inject(ContentService);
  readonly authenticated = signal(false);
  readonly busy = signal(false);
  readonly message = signal('');
  readonly hasError = signal(false);
  readonly coverFile = signal<File | null>(null);
  readonly galleryFiles = signal<File[]>([]);
  readonly unreadCount = () => this.content.contactRequests().filter(item => !item.isRead).length;
  readonly loginForm = this.fb.nonNullable.group({ email: ['', [Validators.required, Validators.email]], password: ['', Validators.required] });
  readonly projectForm = this.fb.nonNullable.group({ title: ['', Validators.required], category: ['Construcción integral', Validators.required], description: ['', Validators.required] });

  constructor() { void this.content.isAuthenticated().then(value => { this.authenticated.set(value); if (value) void this.content.loadAdminData(); }); }
  async login(): Promise<void> { this.busy.set(true); this.message.set(''); try { await this.content.signIn(this.loginForm.value.email!, this.loginForm.value.password!); this.authenticated.set(true); await this.content.loadAdminData(); } catch (error) { this.fail(error); } finally { this.busy.set(false); } }
  async logout(): Promise<void> { await this.content.signOut(); this.authenticated.set(false); }
  selectCover(event: Event): void { this.coverFile.set((event.target as HTMLInputElement).files?.[0] ?? null); }
  selectGallery(event: Event): void { this.galleryFiles.set(Array.from((event.target as HTMLInputElement).files ?? [])); }
  async createProject(): Promise<void> { const cover = this.coverFile(); if (this.projectForm.invalid || !cover) return; this.busy.set(true); this.message.set(''); try { await this.content.createProject(this.projectForm.getRawValue(), cover, this.galleryFiles()); this.projectForm.reset({ category: 'Construcción integral' }); this.coverFile.set(null); this.galleryFiles.set([]); this.hasError.set(false); this.message.set('Proyecto publicado correctamente.'); } catch (error) { this.fail(error); } finally { this.busy.set(false); } }
  async removeProject(id: number, title: string): Promise<void> { if (!confirm(`¿Eliminar “${title}”? Esta acción no se puede deshacer.`)) return; try { await this.content.deleteProject(id); } catch (error) { this.fail(error); } }
  async toggleRead(id: number, value: boolean): Promise<void> { try { await this.content.markRequestRead(id, value); } catch (error) { this.fail(error); } }
  private fail(error: unknown): void { this.hasError.set(true); this.message.set(error instanceof Error ? error.message : 'Ocurrió un error.'); }
}
