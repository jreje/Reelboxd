import { useEffect, useState } from 'react';
import { supabase } from '../../supabase.js';

export function useApi(url) {
    const [result, setResult] = useState({ data: null, error: null });

    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                const response = await fetch(url, {
                    headers: session ? { Authorization: `Bearer ${session.access_token}` } : {},
                    signal: controller.signal
                });
                const body = await response.json().catch(() => null);

                if (!response.ok || !body) {
                    throw new Error(body?.error ?? "Couldn't reach the server.");
                }
                setResult({ data: body, error: null });
            } catch (error) {
                if (!controller.signal.aborted) setResult({ data: null, error: error.message });
            }
        }

        load();
        return () => controller.abort();
    }, [url]);

    return result;
}
