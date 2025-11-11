'use client';

import { Loader2 } from 'lucide-react';

const LoadingSpinner = () => {
    return (
        <div className="flex justify-center py-8" role="status" aria-live="polite">
            <Loader2
                className="w-8 h-8 animate-spin text-gray-400"
                aria-hidden="true"
            />
            <span className="sr-only">Loading...</span>
        </div>
    );
}

export default LoadingSpinner;