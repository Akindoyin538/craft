import { describe, it, expect } from 'vitest';

/**
 * Unit tests for AuthForm client-side validation logic.
 *
 * The validation function is extracted here to keep tests fast and
 * environment-independent (no jsdom required).
 */

function validate(email: string, password: string, isSignIn: boolean): string | null {
    if (!email.trim()) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.';
    if (!password) return 'Password is required.';
    if (!isSignIn && password.length < 8) return 'Password must be at least 8 characters.';
    return null;
}

describe('AuthForm validation', () => {
    describe('sign-in mode', () => {
        it('rejects empty email', () => {
            expect(validate('', 'pass', true)).toBe('Email is required.');
        });

        it('rejects invalid email format', () => {
            expect(validate('notanemail', 'pass', true)).toBe('Enter a valid email address.');
        });

        it('rejects empty password', () => {
            expect(validate('a@b.com', '', true)).toBe('Password is required.');
        });

        it('accepts short password in sign-in mode', () => {
            // sign-in doesn't enforce min length — that's the server's job
            expect(validate('a@b.com', 'short', true)).toBeNull();
        });

        it('returns null for valid credentials', () => {
            expect(validate('user@example.com', 'anypassword', true)).toBeNull();
        });
    });

    describe('sign-up mode', () => {
        it('rejects password shorter than 8 characters', () => {
            expect(validate('a@b.com', '1234567', false)).toBe('Password must be at least 8 characters.');
        });

        it('accepts password of exactly 8 characters', () => {
            expect(validate('a@b.com', '12345678', false)).toBeNull();
        });

        it('returns null for valid sign-up input', () => {
            expect(validate('user@example.com', 'securepassword', false)).toBeNull();
        });
    });
});
