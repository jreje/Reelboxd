import AuthLayout, { AuthField, PasswordField } from './AuthLayout';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../../supabase.js';

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const logIn = async () => {
        setError("");
        setIsSubmitting(true);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password
            });
            if (error) throw error;

            navigate("/", { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            label="Sign in"
            title="Welcome back."
            onSubmit={logIn}
            error={error}
            submitText={isSubmitting ? "Logging in..." : "Log In"}
            isSubmitting={isSubmitting}
            footer={<>New to Reelboxd? <Link to="/signup" className="text-white underline">Create an account</Link></>}
        >
            <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
            <PasswordField autoComplete="current-password" value={password} onChange={setPassword} />
        </AuthLayout>
    );
}
