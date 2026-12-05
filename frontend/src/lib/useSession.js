import { useEffect, useState } from 'react';
import { supabase } from '../../supabase.js';

export function useSession() {
    const [session, setSession] = useState(undefined);

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            setSession(nextSession);
        });

        return () => subscription.unsubscribe();
    }, []);

    return session;
}
