'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface UserMenuProps {
    email: string;
}

/**
 * App-shell account menu.
 * Displays the signed-in user's email and a Sign out button.
 * On sign-out, calls POST /api/auth/signout then redirects to /signin.
 */
export function UserMenu({ email }: UserMenuProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSignOut() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/auth/signout', { method: 'POST' });
            if (!res.ok) throw new Error('Sign out failed');
            router.push('/signin');
        } catch {
            setError('Could not sign out. Please try again.');
            setLoading(false);
        }
    }

    return (
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 truncate max-w-[200px]" title={email}>
                {email}
            </span>
            <button
                onClick={handleSignOut}
                disabled={loading}
                className="rounded-md border border-gray-700 px-3 py-1.5 text-sm text-gray-300 hover:border-gray-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {loading ? 'Signing out…' : 'Sign out'}
            </button>
            {error && (
                <p role="alert" className="text-xs text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}
