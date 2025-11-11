'use client';

import { useMemo } from 'react';
import { User, Clock, Loader2 } from 'lucide-react';
import type { Config, CatalogItem, Resource, TimeSlot } from '@/types';
import { groupByDate, formatTime } from '@/lib/utils';
import LoadingSpinner from '../shared/LoadingSpinner';

interface Props {
    config: Config;
    selectedService: CatalogItem | null;
    setSelectedService: (service: CatalogItem | null) => void;
    selectedProvider: Resource | null;
    setSelectedProvider: (provider: Resource | null) => void;
    selectedTimeSlot: TimeSlot | null;
    setSelectedTimeSlot: (slot: TimeSlot | null) => void;
    availableSlots: TimeSlot[];
    dataLoading: boolean;
    onBook: () => void;
    bookingStatus: 'idle' | 'submitting' | 'success' | 'error';
}

const SalonFlow =({
    config,
    selectedService,
    setSelectedService,
    selectedProvider,
    setSelectedProvider,
    selectedTimeSlot,
    setSelectedTimeSlot,
    availableSlots,
    dataLoading,
    onBook,
    bookingStatus,
}: Props) => {
    const groupedSlots = useMemo(() => {
        return groupByDate(availableSlots);
    }, [availableSlots]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="main">
            <section
                className="bg-white rounded-lg shadow-sm p-6"
                aria-labelledby="service-heading"
            >
                <h2 id="service-heading" className="text-lg font-semibold mb-4">
                    {config.copy.servicesLabel || 'Choose a service'}
                </h2>
                <div className="space-y-3" role="radiogroup" aria-label="Available services">
                    {config.catalog.map((service) => (
                        <button
                            key={service.id}
                            onClick={() => {
                                setSelectedService(service);
                                setSelectedProvider(null);
                                setSelectedTimeSlot(null);
                            }}
                            role="radio"
                            aria-checked={selectedService?.id === service.id}
                            className={`w-full text-left p-4 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${selectedService?.id === service.id
                                    ? 'border-current ring-2'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                            style={
                                selectedService?.id === service.id
                                    ? {
                                        borderColor: 'var(--color-primary)',
                                        '--tw-ring-color': 'var(--color-primary)',
                                    } as any
                                    : {}
                            }
                        >
                            <div className="font-medium">{service.name}</div>
                            <div className="text-sm text-gray-500 mt-1">
                                {service.durationMinutes} min • ${service.price}
                            </div>
                        </button>
                    ))}
                </div>
            </section>
            <section
                className="bg-white rounded-lg shadow-sm p-6"
                aria-labelledby="provider-heading"
            >
                <h2 id="provider-heading" className="text-lg font-semibold mb-4">
                    {config.copy.providersLabel || 'Choose your stylist'}
                </h2>
                {!selectedService ? (
                    <p className="text-gray-400 text-sm" role="status">
                        Select a service first
                    </p>
                ) : (
                    <div className="space-y-3" role="radiogroup" aria-label="Available providers">
                        {config.resources.map((provider) => (
                            <button
                                key={provider.id}
                                onClick={() => {
                                    setSelectedProvider(provider);
                                    setSelectedTimeSlot(null);
                                }}
                                role="radio"
                                aria-checked={selectedProvider?.id === provider.id}
                                className={`w-full text-left p-4 rounded-lg border-2 transition flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-offset-2 ${selectedProvider?.id === provider.id
                                        ? 'border-current ring-2'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                style={
                                    selectedProvider?.id === provider.id
                                        ? {
                                            borderColor: 'var(--color-primary)',
                                            '--tw-ring-color': 'var(--color-primary)',
                                        } as any
                                        : {}
                                }
                            >
                                <User className="w-8 h-8 text-gray-400" aria-hidden="true" />
                                <div className="font-medium">{provider.name}</div>
                            </button>
                        ))}
                    </div>
                )}
        </section>
            <section
                className="bg-white rounded-lg shadow-sm p-6"
                aria-labelledby="time-heading"
            >
                <h2 id="time-heading" className="text-lg font-semibold mb-4">
                    {config.copy.timeLabel || 'Pick a time'}
                </h2>
                {!selectedProvider ? (
                    <p className="text-gray-400 text-sm" role="status">
                        Select a provider first
                    </p>
                ) : dataLoading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto" role="region" aria-label="Available time slots">
                        {Object.entries(groupedSlots).map(([date, slots]) => (
                            <div key={date}>
                                <div className="text-sm font-medium text-gray-700 mb-2">{date}</div>
                                <div
                                    className="grid grid-cols-2 gap-2"
                                    role="radiogroup"
                                    aria-label={`Time slots for ${date}`}
                                >
                                    {(slots as TimeSlot[]).slice(0, 12).map((slot, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedTimeSlot(slot)}
                                            disabled={!slot.available}
                                            role="radio"
                                            aria-checked={selectedTimeSlot === slot}
                                            aria-disabled={!slot.available}
                                            className={`p-2 text-sm rounded border transition focus:outline-none focus:ring-2 focus:ring-offset-1 ${selectedTimeSlot === slot
                                                    ? 'border-current text-white ring-2'
                                                    : slot.available
                                                        ? 'border-gray-200 hover:border-gray-300'
                                                        : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                                                }`}
                                            style={
                                                selectedTimeSlot === slot
                                                    ? {
                                                        backgroundColor: 'var(--color-primary)',
                                                        borderColor: 'var(--color-primary)',
                                                        '--tw-ring-color': 'var(--color-primary)',
                                                    } as any
                                                    : {}
                                            }
                                        >
                                            {formatTime(slot.start)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {selectedTimeSlot && (
                    <button
                        onClick={onBook}
                        disabled={bookingStatus === 'submitting'}
                        aria-busy={bookingStatus === 'submitting'}
                        className="w-full mt-6 py-3 px-4 text-white rounded-lg font-medium transition hover:opacity-90 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2"
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            '--tw-ring-color': 'var(--color-primary)',
                        } as any}
                    >
                        {bookingStatus === 'submitting' ? (
                            <span className="flex items-center justify-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                <span>Booking...</span>
                            </span>
                        ) : (
                            config.copy.cta
                        )}
                    </button>
                )}
            </section>
        </div>
    );
}

export default SalonFlow;