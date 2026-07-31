import { Injectable, signal } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { BusinessInfo, ContactRequest, Project } from './models';
import { DEFAULT_BUSINESS, SEED_PROJECTS } from './seed-data';
import { runtimeConfig } from './runtime-config';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly client: SupabaseClient | null = runtimeConfig.supabaseUrl && runtimeConfig.supabaseAnonKey
    ? createClient(runtimeConfig.supabaseUrl, runtimeConfig.supabaseAnonKey)
    : null;

  readonly projects = signal<Project[]>(SEED_PROJECTS);
  readonly business = signal<BusinessInfo>(DEFAULT_BUSINESS);
  readonly loading = signal(false);
  readonly contactRequests = signal<ContactRequest[]>([]);
  readonly configured = !!this.client;

  constructor() { void this.refresh(); }

  async refresh(): Promise<void> {
    if (!this.client) return;
    this.loading.set(true);
    const [projectsResult, imagesResult, businessResult] = await Promise.all([
      this.client.from('projects').select('*').order('sort_order'),
      this.client.from('project_images').select('*').order('sort_order'),
      this.client.from('business_info').select('*').eq('id', 1).maybeSingle()
    ]);

    if (projectsResult.data?.length) {
      const images = imagesResult.data ?? [];
      this.projects.set(projectsResult.data.map(row => ({
        id: row.id,
        title: row.title,
        description: row.description,
        category: row.category,
        coverUrl: row.cover_url,
        order: row.sort_order,
        images: images.filter(image => image.project_id === row.id).map(image => ({
          url: image.url, title: image.title || row.title, description: image.description
        }))
      })));
    }
    if (businessResult.data) {
      const row = businessResult.data;
      this.business.set({ companyName: row.company_name, contactName: row.contact_name, role: row.role, phone: row.phone,
        email: row.email, facebook: row.facebook, instagram: row.instagram, whatsapp: row.whatsapp });
    }
    this.loading.set(false);
  }

  projectById(id: number): Project | undefined { return this.projects().find(project => project.id === id); }

  async submitContact(payload: Record<string, string>): Promise<void> {
    if (!this.client) throw new Error('Supabase no está configurado');
    const { error } = await this.client.from('contact_requests').insert({
      first_name: payload['firstName'], paternal_surname: payload['paternalSurname'], maternal_surname: payload['maternalSurname'],
      email: payload['email'], phone: payload['phone'], message: payload['message'], language: payload['language']
    });
    if (error) throw error;
  }

  async signIn(email: string, password: string): Promise<void> {
    if (!this.client) throw new Error('Configura Supabase para habilitar el panel');
    const { error } = await this.client.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async isAuthenticated(): Promise<boolean> {
    if (!this.client) return false;
    return !!(await this.client.auth.getSession()).data.session;
  }

  async signOut(): Promise<void> { await this.client?.auth.signOut(); }

  async loadAdminData(): Promise<void> {
    if (!this.client) return;
    const { data, error } = await this.client.from('contact_requests').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    this.contactRequests.set((data ?? []).map(row => ({
      id: row.id, firstName: row.first_name, paternalSurname: row.paternal_surname,
      maternalSurname: row.maternal_surname, email: row.email, phone: row.phone,
      message: row.message, language: row.language, isRead: row.is_read, createdAt: row.created_at
    })));
  }

  async createProject(values: { title: string; description: string; category: string }, cover: File, gallery: File[]): Promise<void> {
    if (!this.client) throw new Error('Supabase no está configurado');
    const folder = `${Date.now()}-${this.slug(values.title)}`;
    const coverUrl = await this.uploadFile(`${folder}/cover-${this.slug(cover.name)}`, cover);
    const { data: created, error } = await this.client.from('projects').insert({
      title: values.title, description: values.description, category: values.category,
      cover_url: coverUrl, sort_order: 0
    }).select('id').single();
    if (error) throw error;

    const imageRows = [];
    for (let index = 0; index < gallery.length; index++) {
      const file = gallery[index];
      const url = await this.uploadFile(`${folder}/gallery/${String(index + 1).padStart(2, '0')}-${this.slug(file.name)}`, file);
      imageRows.push({ project_id: created.id, url, title: values.title, sort_order: index });
    }
    if (imageRows.length) {
      const { error: imageError } = await this.client.from('project_images').insert(imageRows);
      if (imageError) throw imageError;
    }
    await this.refresh();
  }

  async deleteProject(id: number): Promise<void> {
    if (!this.client) return;
    const { error } = await this.client.from('projects').delete().eq('id', id);
    if (error) throw error;
    await this.refresh();
  }

  async markRequestRead(id: number, isRead: boolean): Promise<void> {
    if (!this.client) return;
    const { error } = await this.client.from('contact_requests').update({ is_read: isRead }).eq('id', id);
    if (error) throw error;
    this.contactRequests.update(items => items.map(item => item.id === id ? { ...item, isRead } : item));
  }

  private async uploadFile(path: string, file: File): Promise<string> {
    const { error } = await this.client!.storage.from('project-media').upload(path, file, { upsert: false });
    if (error) throw error;
    return this.client!.storage.from('project-media').getPublicUrl(path).data.publicUrl;
  }

  private slug(value: string): string {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-|-$/g, '');
  }
}
