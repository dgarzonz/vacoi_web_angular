import { Injectable, computed, signal } from '@angular/core';

type Language = 'es' | 'en';

const messages = {
  es: {
    home: 'Inicio', about: 'Nosotros', projects: 'Proyectos', contact: 'Contacto', language: 'Idioma',
    heroA: 'Construcciones', heroB: 'Integrales', latest: 'Últimas construcciones', years: 'Más de 10 años de experiencia', building: 'Construyendo',
    aboutEyebrow: 'Acerca de nosotros', aboutTitle: 'Nuestra historia es lo que cuenta',
    aboutText: 'Vacoi es una constructora comprometida con la creación de viviendas y estructuras innovadoras, ofreciendo soluciones integrales que transforman significativamente la vida de las personas.',
    more: 'Conocer más', projectsTitle: 'Nuestros proyectos',
    projectsText: 'Nuestra experiencia en gestión de proyectos nos permite enfrentar desafíos con eficiencia y flexibilidad, asegurando resultados alineados con las necesidades de cada cliente.',
    benefits: 'Beneficios', benefitsTitle: 'Tu elección es VACOI', send: 'Enviar', sending: 'Enviando…', back: 'Regresar', viewProject: 'Ver proyecto', allProjects: 'Explorar proyectos'
  },
  en: {
    home: 'Home', about: 'About us', projects: 'Projects', contact: 'Contact', language: 'Language',
    heroA: 'Construction', heroB: 'Solutions', latest: 'Latest builds', years: 'More than 10 years of experience', building: 'Building',
    aboutEyebrow: 'About us', aboutTitle: 'Our story is what matters',
    aboutText: 'Vacoi is a construction company committed to creating innovative homes and structures, offering comprehensive solutions that significantly transform people’s lives.',
    more: 'Learn more', projectsTitle: 'Our projects',
    projectsText: 'Our project management experience allows us to face challenges efficiently and flexibly, delivering results aligned with each client’s needs.',
    benefits: 'Benefits', benefitsTitle: 'VACOI is your choice', send: 'Send', sending: 'Sending…', back: 'Back', viewProject: 'View project', allProjects: 'Explore projects'
  }
} as const;

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly language = signal<Language>((localStorage.getItem('vacoi-language') as Language) || 'es');
  readonly text = computed(() => messages[this.language()]);

  setLanguage(language: Language): void {
    this.language.set(language);
    localStorage.setItem('vacoi-language', language);
    document.documentElement.lang = language;
  }
}
