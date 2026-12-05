'use client';

import AuthLayout, { AuthField, PasswordField } from './AuthLayout';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../../supabase';

export default function SignUpPage() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const pendingSession = useRef(null);

    const createAccount = async () => {
        const handle = username.trim();
        const displayName = name.trim();

        if (!displayName) throw new Error("Please enter your name.");
        if (!/^[A-Za-z0-9_]{3,20}$/.test(handle)) {
            throw new Error("Usernames must be 3-20 letters, numbers, or underscores.");
        }

        const lookup = await fetch(`/api/users/${handle}`);
        if (lookup.ok) throw new Error("That username is taken.");
        if (lookup.status !== 404) throw new Error("Couldn't reach the server. Please try again.");

        let session = pendingSession.current;
        if (session?.user.email !== email.trim().toLowerCase()) {
            const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
            if (error) throw error;
            if (!data.session) throw new Error("Check your email to confirm your account.");
            session = data.session;
            pendingSession.current = session;
        }

        const response = await fetch("/api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`
            },
            body: JSON.stringify({ username: handle, displayName })
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            throw new Error(body?.error ?? "Your profile couldn't be saved. Please try again.");
        }

        pendingSession.current = null;
    }

    const signUp = async () => {
        setError("");
        setIsSubmitting(true);

        try {
            await createAccount();
            navigate("/", { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            label="Create account"
            title="Track the films you watch."
            onSubmit={signUp}
            error={error}
            submitText={isSubmitting ? "Creating account..." : "Sign Up"}
            isSubmitting={isSubmitting}
            footer={<>Already have an account? <Link to="/signin" className="text-white underline">Sign in</Link></>}
        >
            <AuthField label="Name" autoComplete="name" value={name} onChange={setName} />
            <AuthField label="Username" autoComplete="username" value={username} onChange={setUsername} />
            <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
            <PasswordField autoComplete="new-password" value={password} onChange={setPassword} />
        </AuthLayout>
    );
}
