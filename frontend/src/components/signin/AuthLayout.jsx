import { Input } from '@base-ui/react';
import { useState } from 'react';
import { Button } from '../ui/button';

const inputClasses = "w-full rounded-sm border border-reel-secondary bg-reel-background px-3 py-2 text-base text-white placeholder:text-reel-secondary focus:outline-none focus:border-[#9ab]";

export default function AuthLayout({ label, title, onSubmit, submitText, isSubmitting, error, footer, children }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    }

    return (
        <main className="mx-auto w-full max-w-sm px-4 pt-10 pb-10 md:max-w-md md:pt-16 lg:max-w-lg">
            <h1 className="text-center font-serif text-2xl font-bold text-white">{title}</h1>
            <section className="mt-8">
                <span className="uppercase text-reel-secondary">{label}</span>
                <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4 border-t border-reel-secondary">
                    <div className="flex flex-col gap-4 bg-reel-second-gray p-4 mt-4">
                        {children}
                        {error && (
                            <p role="alert" className="rounded-sm border border-reel-orange bg-reel-orange/10 px-3 py-2 text-sm text-reel-orange">{error}</p>
                        )}
                        <Button type="submit" disabled={isSubmitting} className="w-full bg-reel-primary py-6 text-lg font-semibold text-white">{submitText}</Button>
                    </div>
                </form>
                <p className="mt-6 text-center text-[#9ab]">{footer}</p>
            </section>
        </main>
    );
}

export function AuthField({ label, value, onChange, type = "text", ...props }) {
    return (
        <label className="flex flex-col gap-1 text-sm text-[#9ab]">
            {label}
            <Input
                className={inputClasses}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                required
                {...props}
            />
        </label>
    );
}

export function PasswordField({ value, onChange, ...props }) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col gap-1 text-sm text-[#9ab]">
            <label htmlFor="password">Password</label>
            <div className="relative">
                <Input
                    id="password"
                    className={`${inputClasses} pr-16`}
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    required
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sm uppercase text-[#9ab] hover:text-white"
                >{showPassword ? "Hide" : "Show"}</button>
            </div>
        </div>
    );
}
