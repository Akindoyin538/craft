import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { UserMenu } from '@/components/auth/UserMenu';

/**
 * Dashboard — server component that guards the route.
 * Unauthenticated visitors are redirected to /signin?reason=session_expired.
 */
export default async function DashboardPage() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/signin?reason=session_expired');
    }

    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
                <span className="font-semibold tracking-tight">CRAFT</span>
                <UserMenu email={user.email!} />
            </header>
            <main className="flex-1 px-6 py-10">
                <h1 className="text-xl font-semibold">Dashboard</h1>
                <p className="mt-2 text-gray-400 text-sm">Welcome back, {user.email}</p>
            </main>
        </div>
    );
}
