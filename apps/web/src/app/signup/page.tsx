'use client';

import { useRouter } from 'next/navigation';
import { AuthForm } from '@/components/auth/AuthForm';

export default function SignUpPage() {
    const router = useRouter();

    async function handleSignUp(email: string, password: string): Promise<string | null> {
        const res = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
            router.push('/dashboard');
            return null;
        }

        const body = await res.json().catch(() => ({}));
        return body.error ?? 'Sign up failed. Please try again.';
    }

    return <AuthForm mode="signup" onSubmit={handleSignUp} />;
}
