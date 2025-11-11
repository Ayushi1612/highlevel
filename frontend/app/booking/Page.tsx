import Link from 'next/link';
import { Calendar, Users, Home, CheckCircle, ArrowRight } from 'lucide-react';
import { getAllConfigs } from '@/lib/config-loader';

export default function HomePage() {
    // Load configs
    const configs = getAllConfigs();

    const iconMap = {
        salon: Users,
        class: Calendar,
        rental: Home,
    };

    const descriptionMap = {
        salon: 'Book appointments with professional stylists',
        class: 'Join fitness and wellness classes',
        rental: 'Reserve rooms and vacation properties',
    };

    const verticals = Object.entries(configs).map(([key, config]) => ({
        id: key,
        name: config.branding.name,
        description: descriptionMap[key as keyof typeof descriptionMap],
        color: config.branding.theme.primary,
        icon: iconMap[key as keyof typeof iconMap],
        catalogCount: config.catalog.length,
        resourceCount: config.resources.length,
        cta: config.copy.cta,
    }));

    const features = [
        {
            title: 'SSR + Hydration',
            description: 'Server-side rendering for fast first paint with progressive hydration',
        },
        {
            title: 'Performance Optimized',
            description: 'Handles 1000+ events with virtualization and memoization',
        },
        {
            title: 'Observable',
            description: 'Request ID propagation and structured logging throughout',
        },
        {
            title: 'Accessible',
            description: 'Keyboard navigation and ARIA roles for screen readers',
        },
        {
            title: 'Config-Driven',
            description: 'Adapts to any vertical using JSON configuration only',
        },
        {
            title: 'Embeddable',
            description: 'Widget mode for easy integration into any website',
        },
    ];

    return (
        <main className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
            <div className="max-w-6xl mx-auto px-4 py-16">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">
                        Universal Booking Platform
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        A config-driven, SSR-first booking interface that adapts to
                        different business needs
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        {verticals.map((v) => (
                            <Link
                                key={v.id}
                                href={`/booking/${v.id}`}
                                className="px-6 py-3 rounded-lg font-medium text-white hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-offset-2"
                                style={{
                                    backgroundColor: v.color,
                                    '--tw-ring-color': v.color,
                                } as any}
                            >
                                Try {v.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {verticals.map((vertical) => {
                        const Icon = vertical.icon;
                        return (
                            <Link
                                key={vertical.id}
                                href={`/booking/${vertical.id}`}
                                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 group focus:outline-none focus:ring-4 focus:ring-offset-2"
                                style={{ '--tw-ring-color': vertical.color } as any}
                            >
                                <div
                                    className="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                                    style={{ backgroundColor: vertical.color }}
                                    aria-hidden="true"
                                >
                                    <Icon className="w-8 h-8 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    {vertical.name}
                                </h2>
                                <p className="text-gray-600 mb-4">{vertical.description}</p>
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <CheckCircle
                                            className="w-4 h-4 mr-2 shrink-0"
                                            style={{ color: vertical.color }}
                                        />
                                        {vertical.catalogCount}{' '}
                                        {vertical.id === 'salon'
                                            ? 'services'
                                            : vertical.id === 'class'
                                                ? 'classes'
                                                : 'properties'}
                                    </div>
                                    {vertical.resourceCount > 0 && (
                                        <div className="flex items-center text-sm text-gray-600">
                                            <CheckCircle
                                                className="w-4 h-4 mr-2 shrink-0"
                                                style={{ color: vertical.color }}
                                            />
                                            {vertical.resourceCount}{' '}
                                            {vertical.id === 'salon' ? 'providers' : 'rooms'}
                                        </div>
                                    )}
                                </div>
                                <div
                                    className="flex items-center text-sm font-medium group-hover:translate-x-2 transition-transform duration-300"
                                    style={{ color: vertical.color }}
                                >
                                    {vertical.cta}
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* features Section */}
                <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                        Platform Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature) => (
                            <Feature
                                key={feature.title}
                                title={feature.title}
                                description={feature.description}
                            />
                        ))}
                    </div>
                </div>

                <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
                    <h2 className="text-2xl font-bold mb-4">🎯 Embed Widget</h2>
                    <p className="mb-6 opacity-90">
                        Integrate the booking widget into your website with a simple iframe:
                    </p>
                    <div className="bg-black bg-opacity-30 backdrop-blur-sm p-4 rounded-lg overflow-x-auto">
                        <code className="text-sm text-green-300">
                            {`<iframe src="http://localhost:3000/embed/salon" width="100%" height="800px" frameborder="0" title="Booking Widget"></iframe>`}
                        </code>
                    </div>
                    <div className="mt-6">
                        <a
                            href="/widget.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
                        >
                            View Widget Demo
                        </a>
                    </div>
                </div>
            </div>
        </main >
    );
}

function Feature({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    return (
        <div className="flex gap-4">
            <div className="shrink-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
            </div>
            <div>
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-600 text-sm">{description}</p>
            </div>
        </div>
    );
}