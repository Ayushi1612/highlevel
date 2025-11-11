'use client';

import { AlertCircle } from 'lucide-react';

interface Props {
    message: string;
    onRetry?: () => void;
}

const ErrorState = ({ message, onRetry }: Props) => {
    return (
        <div
            className="max-w-md w-full mx-auto bg-white rounded-lg shadow-lg p-6"
            role="alert"
            aria-live="assertive"
        >
            <div className="flex items-center gap-3 text-red-600 mb-4">
                <AlertCircle className="w-6 h-6" aria-hidden="true" />
                <h2 className="text-xl font-semibold">Error</h2>
            </div>
            <p className="text-gray-600 mb-4">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                    Retry
                </button>
            )}
        </div>
    );
}

export default ErrorState;