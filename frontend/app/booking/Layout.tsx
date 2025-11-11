'use client';

import { useEffect } from 'react';
import { BookingConfig, BookingStatus } from '@/types';

interface BookingLayoutProps {
    config: BookingConfig;
    bookingStatus: BookingStatus | null;
    children: React.ReactNode;
}

const BookingLayout = ({
    config,
    bookingStatus,
    children
}: BookingLayoutProps) => {
    return (
        // <ThemeProvider theme={config.branding.theme}>
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
                {/* Header */}
                <header className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h1
                        className="text-3xl md:text-4xl font-bold mb-2"
                        style={{ color: 'var(--primary-color)' }}
                    >
                        {config.branding.name}
                    </h1>
                    <p className="text-gray-600 text-sm md:text-base">
                        {getVerticalDescription(config.vertical)}
                    </p>
                </header>
                {bookingStatus && (
                    <div className="mb-6">
                        {/* <StatusAlert status={bookingStatus} /> */}
                    </div>
                )}
                {/* hmain secTion */}
                <main className="bg-white rounded-lg shadow-sm p-6">
                    {children}
                </main>

                {/* Footer */}
                <footer className="mt-8 text-center text-sm text-gray-500">
                    <p>Powered by Universal Booking Platform</p>
                </footer>
            </div>
        </div>
        // </ThemeProvider>
    );
}

export const getVerticalDescription = (vertical: string): string => {
    const descriptions: { [key: string]: string } = {
        salon: 'Book your appointment with our expert stylists',
        class: 'Join our fitness classes and wellness workshops',
        rental: 'Reserve your perfect accommodation or rental'
    };
    return descriptions[vertical] || 'Book your reservation';
}

export default BookingLayout;