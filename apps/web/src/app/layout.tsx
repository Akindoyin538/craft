import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'CRAFT – DeFi on Stellar',
    description: 'Deploy production-ready DeFi apps on Stellar in minutes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-gray-950 text-gray-100 antialiased">
                {children}
            </body>
        </html>
    );
}
