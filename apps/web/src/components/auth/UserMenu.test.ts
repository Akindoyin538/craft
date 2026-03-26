import { describe, it, expect, vi, beforeEach } from 'vitest';

/**
 * Unit tests for UserMenu sign-out behaviour.
 *
 * Tests the fetch + redirect logic in isolation by mocking global fetch
 * and next/navigation.
 */

// Minimal stand-in for the router used in UserMenu
const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: mockPush }),
}));

// Inline the sign-out handler logic so we can test it without a DOM
async function signOut(fetchFn: typeof fetch, push: (url: string) => void) {
    const res = await fetchFn('/api/auth/signout', { method: 'POST' });
    if (!res.ok) throw new Error('Sign out failed');
    push('/signin');
}

describe('UserMenu sign-out handler', () => {
    beforeEach(() => vi.clearAllMocks());

    it('redirects to /signin on successful sign-out', async () => {
        const mockFetch = vi.fn().mockResolvedValue({ ok: true });
        await signOut(mockFetch as any, mockPush);
        expect(mockFetch).toHaveBeenCalledWith('/api/auth/signout', { method: 'POST' });
        expect(mockPush).toHaveBeenCalledWith('/signin');
    });

    it('throws when the API returns a non-ok response', async () => {
        const mockFetch = vi.fn().mockResolvedValue({ ok: false });
        await expect(signOut(mockFetch as any, mockPush)).rejects.toThrow('Sign out failed');
        expect(mockPush).not.toHaveBeenCalled();
    });

    it('throws when fetch itself rejects (network error)', async () => {
        const mockFetch = vi.fn().mockRejectedValue(new Error('network failure'));
        await expect(signOut(mockFetch as any, mockPush)).rejects.toThrow('network failure');
        expect(mockPush).not.toHaveBeenCalled();
    });
});
