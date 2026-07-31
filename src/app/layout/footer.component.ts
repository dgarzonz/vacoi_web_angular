import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="page-shell footer-grid">
        <div>
          <p class="eyebrow light">Comunidad VACOI</p>
          <h2>Construimos espacios que dejan huella.</h2>
        </div>
        <div class="footer-copy">
          <p>Conoce nuestros procesos, avances y proyectos en redes sociales.</p>
          <div class="footer-links">
            @if (content.business().facebook) { <a [href]="content.business().facebook" target="_blank">Facebook ↗</a> }
            @if (content.business().instagram) { <a [href]="content.business().instagram" target="_blank">Instagram ↗</a> }
            @if (content.business().whatsapp) { <a [href]="'https://wa.me/' + content.business().whatsapp" target="_blank">WhatsApp ↗</a> }
            <a routerLink="/contacto">Contacto →</a>
            <a routerLink="/admin">Administración →</a>
          </div>
        </div>
      </div>
      <div class="page-shell footer-bottom"><span>© 2026 VACOI S.A. DE C.V.</span><a href="https://dgarzstudio.com" target="_blank">by DGARZ</a></div>
    </footer>
  `
})
export class FooterComponent { readonly content = inject(ContentService); }
