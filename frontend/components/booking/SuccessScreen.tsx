'use client';

import type { Config } from '@/types';
import { Check } from 'lucide-react';


interface Props {
    config: Config;
    bookingId: string | null;
    onReset: () => void;
}

const SuccessScreen = ({ config, bookingId, onReset }: Props) => {
    return (
        <div
            className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center"
            role="status"
            aria-live="polite"
        >
            <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-primary)' }}
                aria-hidden="true"
            >
                <Check className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-4">Your booking has been successfully confirmed.</p>
            {bookingId && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-500 mb-1">Booking ID</p>
                    <p
                        className="font-mono font-semibold text-lg break-all"
                        style={{ color: 'var(--color-primary)' }}
                    >
                        {bookingId}
                    </p>
                </div>
            )}
            <button
                onClick={onReset}
                className="w-full py-3 px-4 text-white rounded-lg font-medium transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{
                    backgroundColor: 'var(--color-primary)',
                    '--tw-ring-color': 'var(--color-primary)',
                } as any}
            >
                Make Another Booking
            </button>
        </div>
    );
}

export default SuccessScreen;