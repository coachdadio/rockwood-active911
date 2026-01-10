import { createClient } from '@supabase/supabase-js';
import { getEnv } from './env';

const supabaseUrl = getEnv('VITE_SUPABASE_URL');
const supabasePublishableKey = getEnv('VITE_SUPABASE_PUBLISHABLE_KEY');

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
