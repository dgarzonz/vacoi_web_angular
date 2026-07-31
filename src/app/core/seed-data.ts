import { BusinessInfo, Project } from './models';

const project = (id: number, title: string, description: string, count: number, order: number): Project => ({
  id,
  title,
  description,
  category: 'Construcción integral',
  coverUrl: `/assets/projects/${id}/cover.webp`,
  images: Array.from({ length: count }, (_, index) => ({
    url: `/assets/projects/${id}/gallery/${String(index + 1).padStart(2, '0')}.webp`,
    title: `${title} — ${index + 1}`
  })),
  order
});

// Orden y ubicaciones tomados de la base de datos MySQL original (tabla `proyectos`, campo OrdenProyecto).
export const SEED_PROJECTS: Project[] = [
  project(137, 'Lote 5 Palmilla State', 'San José Del Cabo', 7, 1),
  project(135, 'Rolling Hills · Lote 4', 'Los Cabos', 9, 2),
  project(134, 'Palmilla States', 'San José del Cabo', 9, 3),
  project(124, 'Desarrollo Palmita · Pescadero', 'Baja California Sur', 17, 4),
  project(123, 'Vista Lagos 27 · Campestre', 'San José Del Cabo', 29, 5),
  project(121, 'Casa Vista Lagos 26 · Campestre', 'San José Del Cabo', 27, 6),
  project(125, 'Cima 30 · Campestre', 'San José Del Cabo', 23, 7),
  project(128, 'Valles 54 · Casa Habitación Campestre', 'Los Cabos', 17, 8),
  project(132, 'Casa Costa Guerrero', 'Guerrero', 3, 9),
  project(126, 'Valles 53 · Campestre', 'San José, Los Cabos', 6, 10),
  project(127, 'Valles 7 · Campestre', 'San José Del Cabo', 10, 11),
  project(131, 'Casa Costa Guerrero', 'Guerrero', 3, 12),
  project(133, 'Casa Balí · Los Riscos', 'Acapulco, Gro.', 4, 13),
  project(130, 'Casa Dúplex', 'Acapulco, Gro.', 2, 14),
  project(129, 'Villas Diamante', 'Acapulco, Gro.', 7, 15),
  project(120, 'Remodelación de casa habitación', 'Construcción', 13, 16)
].sort((a, b) => a.order - b.order);

export const DEFAULT_BUSINESS: BusinessInfo = {
  companyName: 'VACOI S.A. DE C.V.',
  contactName: 'Arq. Miguel Ángel Espinoza',
  role: 'Director',
  phone: '527441874503',
  email: 'contacto@vacoi.com.mx',
  facebook: 'https://www.facebook.com/profile.php?id=61565375010505&mibextid=wwXIfr&mibextid=wwXIfr',
  instagram: 'https://www.instagram.com/vacoi.construcciones',
  whatsapp: '7441874503'
};
