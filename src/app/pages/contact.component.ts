import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContentService } from '../core/content.service';
import { I18nService } from '../core/i18n.service';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <main class="contact-page dark-section">
      <section class="page-shell contact-layout">
        <div class="contact-intro"><p class="eyebrow light">Hablemos</p><h1>Construyamos<br><em>algo extraordinario.</em></h1><div class="contact-person"><strong>{{ content.business().contactName }}</strong><span>{{ content.business().role }}</span></div></div>
        <div class="contact-card">
          <p class="eyebrow">{{ i18n.language() === 'es' ? 'Formulario de contacto' : 'Contact form' }}</p>
          <h2>{{ i18n.language() === 'es' ? 'Cuéntanos sobre tu proyecto' : 'Tell us about your project' }}</h2>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="form-row"><label>Nombre<input formControlName="firstName" autocomplete="given-name"></label><label>Apellido<input formControlName="paternalSurname" autocomplete="family-name"></label></div>
            <label>Apellido materno<input formControlName="maternalSurname"></label>
            <div class="form-row"><label>Correo electrónico<input type="email" formControlName="email" autocomplete="email"></label><label>Teléfono<input type="tel" formControlName="phone" autocomplete="tel"></label></div>
            <label>Mensaje<textarea formControlName="message" rows="5"></textarea></label>
            <button class="button-primary" type="submit" [disabled]="form.invalid || sending()">{{ sending() ? i18n.text().sending : i18n.text().send }} →</button>
            @if (status()) { <p class="form-status" [class.error]="status() === 'error'">{{ statusMessage() }}</p> }
          </form>
        </div>
      </section>
    </main>
  `
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  readonly content = inject(ContentService);
  readonly i18n = inject(I18nService);
  readonly sending = signal(false);
  readonly status = signal<'success' | 'error' | ''>('');
  readonly statusMessage = signal('');
  readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required], paternalSurname: ['', Validators.required], maternalSurname: [''],
    email: ['', [Validators.required, Validators.email]], phone: ['', Validators.required], message: ['', Validators.required]
  });

  async submit(): Promise<void> {
    if (this.form.invalid) return;
    this.sending.set(true); this.status.set('');
    try {
      await this.content.submitContact({ ...this.form.getRawValue(), language: this.i18n.language() });
      this.status.set('success'); this.statusMessage.set('Gracias. Recibimos tu mensaje y nos pondremos en contacto pronto.'); this.form.reset();
    } catch {
      this.status.set('error');
      this.statusMessage.set(this.content.configured ? 'No fue posible enviar el mensaje. Inténtalo nuevamente.' : 'El formulario estará activo al conectar Supabase. Consulta README.md para configurarlo.');
    } finally { this.sending.set(false); }
  }
}
