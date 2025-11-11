'use client';

import { Loader2 } from 'lucide-react';

interface Props {
    message?: string;
}

export function LoadingState({ message = 'Loading...' }: Props) {
    return (
        <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600">{message}</p>
        </div>
    );
}