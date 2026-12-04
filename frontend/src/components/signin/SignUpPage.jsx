'use client';

import { Input } from '@base-ui/react';
import '../../App.css'
import { useState } from 'react';
import { supabase } from '../../../supabase';
import { createUser } from '/api/users'

export default function SignUpPage() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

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
        <div className="grid">
            <a href="/" className="absolute object-top-left text-base text-white font-semibold font-serif mt-2 ml-2 rounded-md border border-white/60 bg-white/10 px-3 py-2">Back Home</a>
            <div className="flex flex-col text-center text-2xl text-white col-start-1 row-start-1 z-50 font-bold place-self-center font-serif mt-35">
                <img src="../logo.png" className='w-[300px]'/>
                <h1>Create Account</h1>
                <h3 className="text-sm">or <a href="/signin" className="underline">sign in</a> if you already have one!</h3>
                <Input
                    className="mt-4 w-[300px] self-center rounded-md border border-white/60 bg-white/10 px-3 py-2 text-base text-white font-light placeholder:text-white/50 focus:outline-none focus:border-white"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    required
                />
                <Input
                    className="mt-4 w-[300px] self-center rounded-md border border-white/60 bg-white/10 px-3 py-2 text-base text-white font-light placeholder:text-white/50 focus:outline-none focus:border-white"
                    value={name}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                    required
                />
                <Input
                    className="mt-4 w-[300px] self-center rounded-md border border-white/60 bg-white/10 px-3 py-2 text-base text-white font-light placeholder:text-white/50 focus:outline-none focus:border-white"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                />
                <div className="relative mt-4 w-[300px] self-center">
                    <Input 
                        className="w-full rounded-md border border-white/60 bg-white/10 px-3 py-2 text-base text-white font-light placeholder:text-white/50 focus:outline-none focus:border-white"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required 
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-normal text-white/70 hover:text-white"
                    >{showPassword ? "Hide" : "Show"}</button>
                </div>
                <button className="mt-4 self-center w-[100px] rounded-md border border-white/60 bg-white/10 text-base" onClick={signUp}>Sign Up</button>
            </div>
        </div>
    );
}