import { Component } from '@angular/core';

@Component({
  template: `
    <main class="about-page">
      <section class="about-hero dark-section">
        <div class="page-shell">
          <img class="about-logo" src="assets/brand/logo-light.webp" alt="VACOI">
          <div class="about-meta"><span>©2026</span><span>VACOI CONSTRUCCIONES</span></div>
          <div class="about-intro"><p class="eyebrow light">Proyectos integrales</p><h1>Nuestra historia<br>es lo que cuenta</h1></div>
        </div>
      </section>
      <section class="dark-section about-body" id="sobre-nosotros">
        <div class="page-shell split-copy">
          <p class="eyebrow light">Sobre nosotros</p>
          <div>
            <p class="lead-copy">VACOI Vanguardia en Construcción Integral S.A. de C.V. es una empresa constructora orientada principalmente a la edificación y urbanización.</p>
            <p>Contamos con un área de proyectos formada por profesionales comprometidos con la calidad. Entendemos la arquitectura y la construcción como una sola disciplina: desde el concepto y la planeación hasta los acabados y la entrega.</p>
            <p>Más de diez años de experiencia respaldan proyectos diseñados a la medida, con soluciones funcionales, durables y respetuosas con el entorno.</p>
          </div>
        </div>
      </section>
      <section class="values dark-section">
        <div class="page-shell split-copy"><p class="eyebrow light">Nuestros valores</p><div class="values-grid">
          @for (value of values; track value.title) { <article><span>0{{ $index + 1 }}</span><h2>{{ value.title }}</h2><p>{{ value.text }}</p></article> }
        </div></div>
      </section>
      <section class="philosophy page-shell section-grid">
        <img src="assets/site/philosophy.webp" alt="Proceso constructivo VACOI">
        <div class="section-copy"><p class="eyebrow">Nuestra filosofía</p><h2>Evolución visionaria hacia la vanguardia</h2><p>Nos preparamos cada día para innovar y proponer las mejores opciones para nuestros clientes, respetando el medio ambiente y los valores compartidos.</p>
          <div class="mission-grid"><div><h3>Misión</h3><p>Crear proyectos sólidos que brinden funcionalidad, seguridad, durabilidad y estética.</p></div><div><h3>Visión</h3><p>Consolidar una empresa mexicana de prestigio, excelencia y responsabilidad ambiental.</p></div></div>
        </div>
      </section>
    </main>
  `
})
export class AboutComponent {
  readonly values = [
    { title: 'Responsabilidad', text: 'Asumimos cada proyecto de principio a fin con atención, transparencia y compromiso.' },
    { title: 'Profesionalidad', text: 'Combinamos conocimiento técnico, innovación y herramientas de calidad.' },
    { title: 'Agilidad', text: 'Escuchamos, analizamos y respondemos con soluciones oportunas y viables.' },
    { title: 'Confianza', text: 'Construimos relaciones de largo plazo basadas en resultados y comunicación clara.' }
  ];
}
