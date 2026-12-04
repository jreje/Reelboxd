'use client';

import { Input } from '@base-ui/react';
import '../../App.css'
import { useState } from 'react';

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div className="grid">
            <a href="/">Temp Home</a>
            <div className="flex flex-col text-center text-2xl text-white col-start-1 row-start-1 z-50 font-bold place-self-center font-serif mt-25">
                <img src="../logo.png" className='w-[300px]'/>
                <h1>Sign In or <a href="/signup" className="underline">Create Account!</a></h1>
                <Input
                    className="mt-4 w-[300px] self-center rounded-md border border-white/60 bg-white/10 px-3 py-2 text-base text-white font-light placeholder:text-white/50 focus:outline-none focus:border-white"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required />
                <Input 
                    className="mt-4 w-[300px] self-center rounded-md border border-white/60 bg-white/10 px-3 py-2 text-base text-white font-light placeholder:text-white/50 focus:outline-none focus:border-white"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required />
            </div>
        </div>
    );
}