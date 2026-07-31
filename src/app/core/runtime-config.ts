export interface VacoiRuntimeConfig {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}

declare global {
  interface Window { __VACOI_CONFIG__?: VacoiRuntimeConfig; }
}

export const runtimeConfig: VacoiRuntimeConfig =
  typeof window === 'undefined' ? {} : (window.__VACOI_CONFIG__ ?? {});
