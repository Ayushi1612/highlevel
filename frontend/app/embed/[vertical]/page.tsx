import { getConfig } from '@/lib/config-loader';
import BookingContainer from '@/components/booking/BookingContainer';
import { notFound } from 'next/navigation';

export default async function EmbedPage({
    params,
}: {
    params: Promise<{ vertical: string }>;
}) {
    const { vertical } = await params;
    if (!['salon', 'class', 'rental'].includes(vertical)) {
        notFound();
    }

    let config;
    try {
        config = getConfig(vertical);
    } catch (error) {
        return (
            <div className="p-4 text-center text-red-600">
                Failed to load booking widget configuration.
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-50">
            <BookingContainer initialConfig={config} />
        </div>
    );
}

export function generateStaticParams() {
    return [
        { vertical: 'salon' },
        { vertical: 'class' },
        { vertical: 'rental' },
    ];
}

