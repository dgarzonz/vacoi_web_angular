import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { ProjectImage } from '../core/models';

@Component({
  imports: [RouterLink],
  template: `
    <main class="gallery-page page-shell">
      @if (project(); as item) {
        <section class="gallery-head"><a routerLink="/proyectos">← Proyectos</a><p class="eyebrow">{{ item.category }}</p><h1>{{ item.title }}</h1><p>{{ item.description }}</p></section>
        <section class="gallery-grid">
          @for (image of item.images; track image.url) {
            <button class="gallery-item" (click)="openImage($index)" [attr.aria-label]="'Abrir ' + image.title"><img [src]="image.url" [alt]="image.title" loading="lazy"></button>
          }
        </section>
      } @else {
        <section class="empty-state"><h1>Proyecto no encontrado</h1><a class="button-primary" routerLink="/proyectos">Volver a proyectos</a></section>
      }
    </main>
    @if (selectedImage(); as image) {
      <div class="lightbox" (click)="close()">
        <div class="lightbox-inner" (click)="$event.stopPropagation()">
          <div class="lightbox-head"><span>{{ project()?.title }}</span><button (click)="close()">×</button></div>
          <div class="lightbox-image"><button (click)="previous()" [disabled]="selectedIndex() === 0">‹</button><img [src]="image.url" [alt]="image.title"><button (click)="next()" [disabled]="selectedIndex() === (project()?.images?.length ?? 1) - 1">›</button></div>
          <p>{{ selectedIndex() + 1 }} / {{ project()?.images?.length }}</p>
        </div>
      </div>
    }
  `
})
export class GalleryComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(ContentService);
  readonly project = computed(() => this.content.projectById(Number(this.route.snapshot.paramMap.get('id'))));
  readonly selectedIndex = signal(-1);
  readonly selectedImage = computed<ProjectImage | null>(() => this.project()?.images[this.selectedIndex()] ?? null);

  openImage(index: number): void { this.selectedIndex.set(index); document.body.classList.add('no-scroll'); }
  close(): void { this.selectedIndex.set(-1); document.body.classList.remove('no-scroll'); }
  previous(): void { this.selectedIndex.update(index => Math.max(0, index - 1)); }
  next(): void { this.selectedIndex.update(index => Math.min((this.project()?.images.length ?? 1) - 1, index + 1)); }
}
