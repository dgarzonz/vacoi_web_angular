import { Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';
import { I18nService } from '../core/i18n.service';

const DARK_HERO_ROUTES = ['/nosotros', '/contacto'];

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header" [class.scrolled]="scrolled()" [class.on-dark]="onDarkHero() && !scrolled()">
      <nav class="nav-wrap page-shell" aria-label="Navegación principal">
        <div class="nav-side nav-side-left">
          <a routerLink="/contacto" routerLinkActive="active">{{ i18n.text().contact }}</a>
          <button class="text-button" (click)="languageOpen.set(true)">{{ i18n.text().language }}</button>
        </div>
        <a routerLink="/" class="brand" aria-label="VACOI inicio">
          <img [src]="onDarkHero() && !scrolled() ? 'assets/brand/logo-light.webp' : 'assets/brand/logo-dark.webp'" alt="VACOI">
        </a>
        <button class="menu-toggle" (click)="menuOpen.set(true)" aria-label="Abrir menú"><span></span><span></span><span></span></button>
        <div class="nav-side nav-side-right">
          <a routerLink="/nosotros" routerLinkActive="active">{{ i18n.text().about }}</a>
          <a routerLink="/proyectos" routerLinkActive="active">{{ i18n.text().projects }}</a>
        </div>
      </nav>
    </header>

    @if (menuOpen()) {
      <div class="menu-backdrop" (click)="menuOpen.set(false)">
        <section class="menu-panel" (click)="$event.stopPropagation()">
          <div class="menu-panel-head">
            <img src="assets/brand/logo-dark.webp" alt="VACOI">
            <button class="round-button" (click)="menuOpen.set(false)" aria-label="Cerrar menú">×</button>
          </div>
          <div class="menu-links">
            <a routerLink="/" (click)="menuOpen.set(false)">{{ i18n.text().home }}</a>
            <a routerLink="/nosotros" (click)="menuOpen.set(false)">{{ i18n.text().about }}</a>
            <a routerLink="/proyectos" (click)="menuOpen.set(false)">{{ i18n.text().projects }}</a>
            <a routerLink="/contacto" (click)="menuOpen.set(false)">{{ i18n.text().contact }}</a>
            <button (click)="languageOpen.set(true)">{{ i18n.text().language }}</button>
          </div>
        </section>
      </div>
    }
    @if (languageOpen()) {
      <div class="language-backdrop" (click)="languageOpen.set(false)">
        <section class="language-modal" (click)="$event.stopPropagation()">
          <button class="round-button" (click)="languageOpen.set(false)">×</button>
          <p>{{ i18n.text().language }}</p>
          <button [class.selected]="i18n.language() === 'es'" (click)="setLanguage('es')">Español</button>
          <button [class.selected]="i18n.language() === 'en'" (click)="setLanguage('en')">English</button>
        </section>
      </div>
    }
  `
})
export class HeaderComponent {
  private readonly router = inject(Router);
  readonly i18n = inject(I18nService);
  readonly menuOpen = signal(false);
  readonly languageOpen = signal(false);
  readonly scrolled = signal(false);
  readonly onDarkHero = signal(DARK_HERO_ROUTES.includes(this.currentPath(this.router.url)));

  constructor() {
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => this.onDarkHero.set(DARK_HERO_ROUTES.includes(this.currentPath(event.urlAfterRedirects))));
  }

  @HostListener('window:scroll') onScroll(): void { this.scrolled.set(window.scrollY > 32); }
  setLanguage(language: 'es' | 'en'): void { this.i18n.setLanguage(language); this.languageOpen.set(false); }
  private currentPath(url: string): string { return url.split('?')[0].split('#')[0]; }
}
