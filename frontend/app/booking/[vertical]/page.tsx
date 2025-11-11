import { getConfig } from '@/lib/config-loader';
import BookingContainer from '@/components/booking/BookingContainer';
import { notFound } from 'next/navigation';

export default async function BookingPage({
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
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="max-w-md w-full mx-4 bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-red-600 mb-4">
                        Configuration Error
                    </h2>
                    <p className="text-gray-600">
                        Unable to load booking configuration for &quot;{vertical}&quot;.
                    </p>
                </div>
            </div>
        );
    }

    return <BookingContainer initialConfig={config} />;
}

export function generateStaticParams() {
    return [
        { vertical: 'salon' },
        { vertical: 'class' },
        { vertical: 'rental' },
    ];
}

