import { createUserSupabaseClient, isSupabaseConfigured, supabaseAnon } from '../config/supabase.js';

export async function requireAuth(req, res, next) {
  if (!isSupabaseConfigured()) {
    return res.status(503).json({
      error: 'Supabase is not configured. Add SUPABASE_URL and SUPABASE_ANON_KEY to backend/.env.'
    });
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Missing Bearer token.' });
  }

  try {
    const { data, error } = await supabaseAnon.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({ error: 'Invalid or expired authentication session.' });
    }

    req.user = data.user;
    req.accessToken = token;
    req.supabase = createUserSupabaseClient(token);

    // Fetch user role & profile
    const { data: profile } = await req.supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    req.profile = profile || { id: data.user.id, email: data.user.email, role: 'citizen' };
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Authentication verification failed.' });
  }
}

export async function optionalAuth(req, res, next) {
  if (!isSupabaseConfigured()) return next();
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  if (!token) return next();

  try {
    const { data } = await supabaseAnon.auth.getUser(token);
    if (data?.user) {
      req.user = data.user;
      req.accessToken = token;
      req.supabase = createUserSupabaseClient(token);
    }
  } catch {
    // Ignore optional auth failure
  }
  return next();
}

export function requireAdmin(req, res, next) {
  if (!req.profile || req.profile.role !== 'admin') {
    return res.status(403).json({
      error: 'Forbidden: Administrator role required to perform this action.'
    });
  }
  return next();
}
