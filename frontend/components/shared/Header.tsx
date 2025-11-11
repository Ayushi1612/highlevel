'use client';

import Link from 'next/link';
import type { Config } from '@/types';

interface Props {
    config: Config;
}

const Header = ({ config }: Props) => {
    return (
        <header className="bg-white shadow-sm border-b" role="banner">
            <div className="max-w-6xl mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="focus:outline-none focus:ring-2 focus:ring-offset-2 rounded">
                        <h1
                            className="text-2xl font-bold"
                            style={{ color: 'var(--color-primary)' }}
                        >
                            {config.branding.name}
                        </h1>
                    </Link>
                    <nav aria-label="Main navigation">
                        <Link
                            href="/"
                            className="text-sm text-gray-600 hover:text-gray-900 transition focus:outline-none focus:ring-2 focus:ring-offset-2 rounded px-2 py-1"
                        >
                        Back to Home
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;