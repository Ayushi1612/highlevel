'use client';

import { useState } from 'react';
import { Calendar, Loader2, Home } from 'lucide-react';
import type { Config, CatalogItem, InventoryDay } from '@/types';
import { calculateNights } from '@/lib/utils';
import LoadingSpinner from '../shared/LoadingSpinner';

interface Props {
    config: Config;
    selectedItem: CatalogItem | null;
    setSelectedItem: (item: CatalogItem | null) => void;
    dateRange: { start: string; end: string } | null;
    setDateRange: (range: { start: string; end: string } | null) => void;
    inventory: InventoryDay[];
    dataLoading: boolean;
    onBook: () => void;
    bookingStatus: 'idle' | 'submitting' | 'success' | 'error';
}

const RentalFlow = ({
    config,
    selectedItem,
    setSelectedItem,
    dateRange,
    setDateRange,
    inventory,
    dataLoading,
    onBook,
    bookingStatus,
}: Props) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const handleDateRangeSubmit = () => {
        if (startDate && endDate) {
            setDateRange({ start: startDate, end: endDate });
        }
    };

    const totalNights = dateRange && startDate && endDate ? calculateNights(startDate, endDate) : 0;

    const totalPrice = selectedItem && totalNights ? (selectedItem.pricePerNight || 0) * totalNights : 0;

    const hasUnavailableDates = inventory.some((d) => d.availableCount === 0);
    const minDate = new Date().toISOString().split('T')[0];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" role="main">
            <div className="space-y-6">
                <section
                    className="bg-white rounded-lg shadow-sm p-6"
                    aria-labelledby="dates-heading"
                >
                    <h2 id="dates-heading" className="text-lg font-semibold mb-4">
                        {config.copy.dateRangeLabel || 'Select dates'}
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="check-in" className="block text-sm font-medium text-gray-700 mb-1">
                                Check-in
                            </label>
                            <input
                                id="check-in"
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                min={minDate}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1"
                                style={{ '--tw-ring-color': 'var(--color-primary)' } as any}
                                aria-required="true"
                            />
                        </div>
                        <div>
                            <label htmlFor="check-out" className="block text-sm font-medium text-gray-700 mb-1">
                                Check-out
                            </label>
                            <input
                                id="check-out"
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                min={startDate || minDate}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1"
                                style={{ '--tw-ring-color': 'var(--color-primary)' } as any}
                                aria-required="true"
                            />
                        </div>
                        <button
                            onClick={handleDateRangeSubmit}
                            disabled={!startDate || !endDate}
                            className="w-full py-2 px-4 text-white rounded-lg font-medium transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2"
                            style={{
                                backgroundColor: 'var(--color-primary)',
                                '--tw-ring-color': 'var(--color-primary)',
                            } as any}
                        >
                            Check Availability
                        </button>
                    </div>
                </section>
                <section
                    className="bg-white rounded-lg shadow-sm p-6"
                    aria-labelledby="accommodation-heading"
                >
                    <h2 id="accommodation-heading" className="text-lg font-semibold mb-4">
                        Choose Accommodation
                    </h2>
                    <div className="space-y-3" role="radiogroup" aria-label="Available accommodations">
                        {config.catalog.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSelectedItem(item)}
                                role="radio"
                                aria-checked={selectedItem?.id === item.id}
                                className={`w-full text-left p-4 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${selectedItem?.id === item.id
                                        ? 'border-current ring-2'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                style={
                                    selectedItem?.id === item.id
                                        ? {
                                            borderColor: 'var(--color-primary)',
                                            '--tw-ring-color': 'var(--color-primary)',
                                        } as any
                                        : {}
                                }
                            >
                                <div className="flex items-center gap-3">
                                    <Home className="w-8 h-8 text-gray-400" aria-hidden="true" />
                                    <div className="flex-1">
                                        <div className="font-medium">{item.name}</div>
                                        <div className="text-sm text-gray-500 mt-1">
                                            ${item.pricePerNight}/night • {item.inventory} available
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>
            </div>
            <section
                className="bg-white rounded-lg shadow-sm p-6"
                aria-labelledby="availability-heading"
            >
                <h2 id="availability-heading" className="text-lg font-semibold mb-4">
                    Availability
                </h2>
                {!dateRange ? (
                    <p className="text-gray-400 text-sm" role="status">
                        Select dates to check availability
                    </p>
                ) : !selectedItem ? (
                    <p className="text-gray-400 text-sm" role="status">
                        Select an accommodation
                    </p>
                ) : dataLoading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        <div
                            className="space-y-2 mb-6 max-h-60 overflow-y-auto"
                            role="list"
                            aria-label="Daily availability"
                        >
                            {inventory.map((day) => (
                                <div
                                    key={day.date}
                                    className="flex justify-between items-center p-2 border-b"
                                    role="listitem"
                                >
                                    <span className="text-sm">
                                        {new Date(day.date).toLocaleDateString([], {
                                            weekday: 'short',
                                            month: 'short',
                                            day: 'numeric',
                                        })}
                                    </span>
                                    <span
                                        className={`text-sm font-medium ${day.availableCount > 0 ? 'text-green-600' : 'text-red-600'
                                            }`}
                                        aria-label={
                                            day.availableCount > 0
                                                ? `${day.availableCount} available`
                                                : 'Sold out'
                                        }
                                    >
                                        {day.availableCount > 0 ? `${day.availableCount} available` : 'Sold out'}
                                    </span>
                                </div>
                            ))}
                        </div>
                        {totalNights > 0 && (
                            <div className="border-t pt-4 space-y-2 mb-6" role="region" aria-label="Booking summary">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Nights:</span>
                                    <span className="font-medium">{totalNights}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Price per night:</span>
                                    <span className="font-medium">${selectedItem.pricePerNight}</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                                    <span>Total:</span>
                                    <span style={{ color: 'var(--color-primary)' }}>${totalPrice}</span>
                                </div>
                            </div>
                        )}
                        <button
                            onClick={onBook}
                            disabled={bookingStatus === 'submitting' || hasUnavailableDates}
                            aria-busy={bookingStatus === 'submitting'}
                            aria-disabled={hasUnavailableDates}
                            className="w-full py-3 px-4 text-white rounded-lg font-medium transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2"
                            style={{
                                backgroundColor: 'var(--color-primary)',
                                '--tw-ring-color': 'var(--color-primary)',
                            } as any}
                        >
                            {bookingStatus === 'submitting' ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                    <span>Reserving...</span>
                                </span>
                            ) : hasUnavailableDates ? (
                                'Not Available'
                            ) : (
                                config.copy.cta
                            )}
                        </button>
                    </>
                )}
            </section>
        </div>
    );
}

export default RentalFlow;