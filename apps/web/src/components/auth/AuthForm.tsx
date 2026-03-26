'use client';

import { useState, FormEvent } from 'react';

export type AuthFormMode = 'signin' | 'signup';

export interface AuthFormProps {
    mode: AuthFormMode;
    /** Called with validated credentials; should return an error string or null. */
    onSubmit: (email: string, password: string) => Promise<string | null>;
    /** Shown when the session has expired and the user was redirected here. */
    sessionExpired?: boolean;
}

/**
 * Shared sign-in / sign-up form.
 *
 * Handles:
 * - Client-side field validation (non-empty, valid email, min password length)
 * - Session-expired banner
 * - Invalid-credentials error state
 * - Loading / disabled state during submission
 * - Accessible labels and aria-live error region
 */
export function AuthForm({ mode, onSubmit, sessionExpired = false }: AuthFormProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const isSignIn = mode === 'signin';

    function validate(): string | null {
        if (!email.trim()) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.';
        if (!password) return 'Password is required.';
        if (!isSignIn && password.length < 8) return 'Password must be at least 8 characters.';
        return null;
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);

        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);
        try {
            const serverError = await onSubmit(email, password);
            if (serverError) setError(serverError);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-sm space-y-6">
                <h1 className="text-2xl font-semibold tracking-tight">
                    {isSignIn ? 'Sign in to CRAFT' : 'Create your account'}
                </h1>

                {sessionExpired && (
                    <div role="alert" className="rounded-md bg-yellow-900/40 border border-yellow-700 px-4 py-3 text-sm text-yellow-300">
                        Your session has expired. Please sign in again.
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            className="w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                            placeholder="you@example.com"
                            aria-describedby={error ? 'auth-error' : undefined}
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            autoComplete={isSignIn ? 'current-password' : 'new-password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            className="w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                            placeholder={isSignIn ? '••••••••' : 'Min. 8 characters'}
                        />
                    </div>

                    {error && (
                        <p id="auth-error" role="alert" className="text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-950 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? (isSignIn ? 'Signing in…' : 'Creating account…') : (isSignIn ? 'Sign in' : 'Create account')}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-400">
                    {isSignIn ? (
                        <>Don&apos;t have an account?{' '}
                            <a href="/signup" className="text-indigo-400 hover:text-indigo-300 underline">Sign up</a>
                        </>
                    ) : (
                        <>Already have an account?{' '}
                            <a href="/signin" className="text-indigo-400 hover:text-indigo-300 underline">Sign in</a>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}
