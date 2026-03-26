'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { AuthForm } from '@/components/auth/AuthForm';

export default function SignInPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const sessionExpired = searchParams.get('reason') === 'session_expired';
    const redirectTo = searchParams.get('redirectTo') ?? '/dashboard';

    async function handleSignIn(email: string, password: string): Promise<string | null> {
        const res = await fetch('/api/auth/signin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
            router.push(redirectTo);
            return null;
        }

        const body = await res.json().catch(() => ({}));
        // 401 → invalid credentials; surface the server message directly
        return body.error ?? 'Sign in failed. Please try again.';
    }

    return (
        <AuthForm
            mode="signin"
            onSubmit={handleSignIn}
            sessionExpired={sessionExpired}
        />
    );
}
