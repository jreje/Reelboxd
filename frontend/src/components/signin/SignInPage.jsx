import AuthLayout, { AuthField, PasswordField } from './AuthLayout';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../../supabase.js';

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const logIn = async () => {
        setError("");

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            setError(error.message);
            return;
        }

        navigate("/", { replace: true });

        // This should be about it for logging in I think.
    }

    return (
        <AuthLayout
            label="Sign in"
            title="Welcome back."
            onSubmit={logIn}
            error={error}
            submitText="Log In"
            footer={<>New to Reelboxd? <Link to="/signup" className="text-white underline">Create an account</Link></>}
        >
            <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
            <PasswordField autoComplete="current-password" value={password} onChange={setPassword} />
        </AuthLayout>
    );
}
