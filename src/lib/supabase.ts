import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://msyblaohdkpztytpbszp.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_ZtFIWz7_rwHov2Me1cWsHQ_qTw9rH56';

const endpoint = new URL(SUPABASE_URL);
const isLocalDevelopmentEndpoint = import.meta.env.DEV &&
  (endpoint.hostname === 'localhost' || endpoint.hostname === '127.0.0.1');
if (
  endpoint.username ||
  endpoint.password ||
  (endpoint.protocol !== 'https:' && !isLocalDevelopmentEndpoint) ||
  (!endpoint.hostname.endsWith('.supabase.co') && !isLocalDevelopmentEndpoint) ||
  !SUPABASE_KEY.trim()
) {
  throw new Error('Invalid Supabase project configuration.');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});
