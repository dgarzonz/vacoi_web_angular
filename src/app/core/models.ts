export interface ProjectImage {
  url: string;
  title: string;
  description?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  coverUrl: string;
  images: ProjectImage[];
  order: number;
}

export interface BusinessInfo {
  companyName: string;
  contactName: string;
  role: string;
  phone: string;
  email: string;
  facebook: string;
  instagram: string;
  whatsapp: string;
}

export interface ContactRequest {
  id: number;
  firstName: string;
  paternalSurname: string;
  maternalSurname: string;
  email: string;
  phone: string;
  message: string;
  language: string;
  isRead: boolean;
  createdAt: string;
}
