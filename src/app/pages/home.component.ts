import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { I18nService } from '../core/i18n.service';

@Component({
  imports: [RouterLink],
  template: `
    <main>
      <section class="home-hero page-shell">
        <div class="hero-copy reveal">
          <h1>{{ i18n.text().heroA }}<br><em>{{ i18n.text().heroB }}</em></h1>
          <p>VACOI S.A. DE C.V.</p>
        </div>
        <div class="hero-images">
          <img src="assets/site/hero-1.webp" alt="Residencia VACOI" fetchpriority="high">
          <img src="assets/site/hero-2.webp" alt="Construcción VACOI">
          <img src="assets/site/hero-3.webp" alt="Proyecto residencial VACOI">
        </div>
        <div class="latest-list">
          <p class="eyebrow">{{ i18n.text().latest }}</p>
          @for (project of content.projects().slice(0, 3); track project.id) {
            <a [routerLink]="['/proyectos', project.id]"><span>{{ project.title }}</span><span>↗</span></a>
          }
        </div>
      </section>

      <section class="experience-banner">
        <div><strong>{{ i18n.text().years }}</strong><span>{{ i18n.text().building }}</span></div>
      </section>

      <section class="story page-shell section-grid">
        <div class="story-image"></div>
        <div class="section-copy">
          <p class="eyebrow">{{ i18n.text().aboutEyebrow }}</p>
          <h2>{{ i18n.text().aboutTitle }}</h2>
          <p>{{ i18n.text().aboutText }}</p>
          <a class="button-primary" routerLink="/nosotros">{{ i18n.text().more }} →</a>
          <img src="assets/site/detail.webp" alt="Detalle arquitectónico">
        </div>
      </section>

      <section class="benefits">
        <div class="page-shell benefits-grid">
          <div><p class="eyebrow">{{ i18n.text().benefits }}</p><h2>{{ i18n.text().benefitsTitle }}</h2></div>
          <div class="benefit-list">
            @for (item of benefits; track item.title) {
              <article><span>0{{ $index + 1 }}</span><div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div></article>
            }
          </div>
        </div>
      </section>

      <section class="project-preview page-shell">
        <div class="section-heading"><div><p class="eyebrow">Portafolio</p><h2>{{ i18n.text().projectsTitle }}</h2></div><a routerLink="/proyectos">{{ i18n.text().allProjects }} →</a></div>
        <div class="preview-grid">
          @for (project of content.projects().slice(0, 7); track project.id) {
            <a class="project-tile" [routerLink]="['/proyectos', project.id]">
              <img [src]="project.coverUrl" [alt]="project.title" loading="lazy">
              <div><span>{{ project.category }}</span><h3>{{ project.title }}</h3></div>
            </a>
          }
        </div>
      </section>
    </main>
  `
})
export class HomeComponent {
  readonly i18n = inject(I18nService);
  readonly content = inject(ContentService);
  readonly benefits = [
    { title: 'Diseños integrales y funcionales', text: 'Cada espacio, material y detalle responde a las necesidades y al estilo de vida de nuestros clientes.' },
    { title: 'Tecnología avanzada', text: 'Integramos automatización, eficiencia energética y soluciones contemporáneas desde el diseño.' },
    { title: 'Espacios abiertos y luminosos', text: 'Creamos conexiones armónicas entre interior y exterior para ampliar la experiencia de cada vivienda.' },
    { title: 'Calidad y durabilidad', text: 'Materiales de alto desempeño y ejecución precisa para construir patrimonio que perdura.' }
  ];
}
