import { supabase } from '../../supabase.js';

export async function apiRequest(url, options = {}) {
    const { data: { session } } = await supabase.auth.getSession();
    const response = await fetch(url, {
        ...options,
        headers: session ? { Authorization: `Bearer ${session.access_token}` } : {}
    });

    if (response.status === 204) return null;

    const body = await response.json().catch(() => null);
    if (!response.ok || !body) throw new Error(body?.error ?? "Couldn't reach the server.");
    return body;
}
