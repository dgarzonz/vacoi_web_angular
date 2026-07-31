import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { I18nService } from '../core/i18n.service';

@Component({
  imports: [RouterLink],
  template: `
    <main class="projects-page">
      <section class="projects-hero page-shell">
        <p class="eyebrow">Portafolio</p><h1>{{ i18n.text().projects }}</h1>
        <div class="projects-intro"><p>{{ i18n.text().projectsText }}</p></div>
        <div class="projects-mosaic"><img src="assets/site/projects-1.webp" alt="Proyecto VACOI"><img src="assets/site/projects-2.webp" alt="Proyecto VACOI"><img src="assets/site/projects-3.webp" alt="Proyecto VACOI"></div>
      </section>
      <section class="page-shell catalog-section">
        <div class="section-heading"><div><p class="eyebrow">Galería</p><h2>{{ i18n.text().projectsTitle }}</h2></div><p>Diseño, calidad y dedicación en cada etapa.</p></div>
        <div class="catalog-grid">
          @for (project of content.projects(); track project.id) {
            <a class="catalog-card" [routerLink]="['/proyectos', project.id]">
              <div class="image-frame"><img [src]="project.coverUrl" [alt]="project.title" loading="lazy"><span>{{ String($index + 1).padStart(2, '0') }}</span></div>
              <p>{{ project.category }}</p><h2>{{ project.title }}</h2><span class="card-link">{{ i18n.text().viewProject }} →</span>
            </a>
          }
        </div>
      </section>
    </main>
  `
})
export class ProjectsComponent {
  readonly content = inject(ContentService);
  readonly i18n = inject(I18nService);
  readonly String = String;
}
