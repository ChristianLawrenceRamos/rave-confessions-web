// Supabase client setup (for future backend integration)

// This will be used when connecting to Supabase
// For now, we'll use localStorage for mock data

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

let supabaseClient: any = null;

/**
 * Initialize Supabase client
 */
export function initSupabase(config: SupabaseConfig) {
  // This will be implemented when Supabase is added
  // For now, return null to indicate we're using localStorage
  return null;
}

/**
 * Get Supabase client
 */
export function getSupabaseClient() {
  return supabaseClient;
}

/**
 * Check if Supabase is configured
 */
export function isSupabaseConfigured(): boolean {
  return supabaseClient !== null;
}
