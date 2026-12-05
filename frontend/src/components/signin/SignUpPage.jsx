'use client';

import AuthLayout, { AuthField, PasswordField } from './AuthLayout';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../../supabase';

export default function SignUpPage() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const signUp = async () => {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });

        if (error) {
            window.alert("Sign up error: " + error.message);
            return;
        }

        // !!!
        // Here is where the actual account creation would happen
        // With the backend
        // !!!
    }

    return (
        <AuthLayout
            label="Create account"
            title="Track the films you watch."
            onSubmit={signUp}
            submitText="Sign Up"
            footer={<>Already have an account? <Link to="/signin" className="text-white underline">Sign in</Link></>}
        >
            <AuthField label="Name" autoComplete="name" value={name} onChange={setName} />
            <AuthField label="Username" autoComplete="username" value={username} onChange={setUsername} />
            <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
            <PasswordField autoComplete="new-password" value={password} onChange={setPassword} />
        </AuthLayout>
    );
}
