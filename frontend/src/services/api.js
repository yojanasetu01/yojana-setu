import { supabase } from './supabaseClient';

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  'https://yojana-setu-hosting-api.onrender.com/api';

async function getAuthHeaders() {
  if (!supabase) return {};
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiRequest(path, { method = 'GET', body = null, isFormData = false } = {}) {
  const authHeaders = await getAuthHeaders();
  const headers = { ...authHeaders };
  if (!isFormData && body !== null) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body === null ? null : isFormData ? body : JSON.stringify(body)
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errData = await res.json();
      message = errData.error || message;
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }
  return res.json();
}

export async function downloadProtectedFile(path, filename) {
  const authHeaders = await getAuthHeaders();
  const res = await fetch(`${API_BASE}${path}`, { headers: authHeaders });
  if (!res.ok) throw new Error('Failed to download file');
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}
