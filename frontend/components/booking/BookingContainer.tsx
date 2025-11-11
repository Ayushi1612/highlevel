'use client';

import { useState, useEffect } from 'react';
import type { Config, CatalogItem, Resource, TimeSlot, Session, InventoryDay } from '@/types';
import { applyTheme } from '@/lib/utils';
import { generateRequestId, logger } from '@/lib/logger';
import {
    fetchAvailability,
    fetchSessions,
    fetchInventory,
    createBooking,
} from '@/lib/api-client';
import SalonFlow from './SalonFlow';
import ClassFlow from './ClassFlow';
import RentalFlow from './RentalFlow';
import SuccessScreen from './SuccessScreen';
import Header from '../shared/Header';

interface Props {
    initialConfig: Config;
}

const BookingContainer = ({ initialConfig }: Props) =>   {
    const [config] = useState<Config>(initialConfig);

    const [selectedService, setSelectedService] = useState<CatalogItem | null>(null);
    const [selectedProvider, setSelectedProvider] = useState<Resource | null>(null);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);
    const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
    const [dateRange, setDateRange] = useState<{ start: string; end: string } | null>(null);

    const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
    const [sessions, setSessions] = useState<Session[]>([]);
    const [inventory, setInventory] = useState<InventoryDay[]>([]);
    const [dataLoading, setDataLoading] = useState(false);

    const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [bookingId, setBookingId] = useState<string | null>(null);

    useEffect(() => {
        applyTheme(config.branding.theme);
    }, [config]);

    useEffect(() => {
        const fetchData = async () => {
            setDataLoading(true);

            try {
                if (config.vertical === 'salon' && selectedService && selectedProvider) {
                    const start = new Date().toISOString();
                    const end = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
                    const data = await fetchAvailability({
                        serviceId: selectedService.id,
                        providerId: selectedProvider.id,
                        start,
                        end,
                    });
                    setAvailableSlots(data.slots || []);
                } else if (config.vertical === 'class' && selectedService) {
                    const start = new Date().toISOString();
                    const data = await fetchSessions({
                        classId: selectedService.id,
                        start,
                    });
                    setSessions(data.sessions || []);
                } else if (config.vertical === 'rental' && selectedItem && dateRange) {
                    const data = await fetchInventory({
                        itemId: selectedItem.id,
                        startDate: dateRange.start,
                        endDate: dateRange.end,
                    });
                    setInventory(data.inventory || []);
                }
            } catch (error) {
                logger.error('data_fetch_error', { error: String(error) });
            } finally {
                setDataLoading(false);
            }
        };
        fetchData();
    }, [config.vertical, selectedService, selectedProvider, selectedItem, dateRange]);

    const handleBooking = async () => {
        const reqId = generateRequestId();
        setBookingStatus('submitting');

        try {
            const payload: any = {
                vertical: config.vertical,
                reqId,
            };
            if (config.vertical === 'salon') {
                payload.selection = {
                    serviceId: selectedService?.id,
                    providerId: selectedProvider?.id,
                    timeSlot: selectedTimeSlot,
                };
                payload.capacityRemaining = selectedTimeSlot?.capacityRemaining;
            } else if (config.vertical === 'class') {
                payload.selection = {
                    sessionId: selectedSession?.id,
                    classId: selectedSession?.classId,
                };
                const seatsLeft = (selectedSession?.seatsTotal || 0) - (selectedSession?.seatsBooked || 0);
                payload.capacityRemaining = seatsLeft;
            } else if (config.vertical === 'rental') {
                payload.selection = {
                    itemId: selectedItem?.id,
                    dateRange,
                };
                payload.capacityRemaining = 1;
            }

            const result = await createBooking(payload);

            if (result.status === 'confirmed') {
                setBookingStatus('success');
                setBookingId(result.bookingId);
            } else {
                setBookingStatus('error');
            }
        } catch (error) {
            setBookingStatus('error');
        }
    };

    const resetBooking = () => {
        setSelectedService(null);
        setSelectedProvider(null);
        setSelectedTimeSlot(null);
        setSelectedSession(null);
        setSelectedItem(null);
        setDateRange(null);
        setBookingStatus('idle');
        setBookingId(null);
    };

    if (bookingStatus === 'success') {
        return (
            <>
                <Header config={config} />
                <main className="max-w-6xl mx-auto px-4 py-8">
                    <SuccessScreen config={config} bookingId={bookingId} onReset={resetBooking} />
                </main>
            </>
        );
    }

    return (
        <>
            <Header config={config} />
            <main className="max-w-6xl mx-auto px-4 py-8">
                {config.vertical === 'salon' && (
                    <SalonFlow
                        config={config}
                        selectedService={selectedService}
                        setSelectedService={setSelectedService}
                        selectedProvider={selectedProvider}
                        setSelectedProvider={setSelectedProvider}
                        selectedTimeSlot={selectedTimeSlot}
                        setSelectedTimeSlot={setSelectedTimeSlot}
                        availableSlots={availableSlots}
                        dataLoading={dataLoading}
                        onBook={handleBooking}
                        bookingStatus={bookingStatus}
                    />
                )}

                {config.vertical === 'class' && (
                    <ClassFlow
                        config={config}
                        selectedService={selectedService}
                        setSelectedService={setSelectedService}
                        selectedSession={selectedSession}
                        setSelectedSession={setSelectedSession}
                        sessions={sessions}
                        dataLoading={dataLoading}
                        onBook={handleBooking}
                        bookingStatus={bookingStatus}
                    />
                )}

                {config.vertical === 'rental' && (
                    <RentalFlow
                        config={config}
                        selectedItem={selectedItem}
                        setSelectedItem={setSelectedItem}
                        dateRange={dateRange}
                        setDateRange={setDateRange}
                        inventory={inventory}
                        dataLoading={dataLoading}
                        onBook={handleBooking}
                        bookingStatus={bookingStatus}
                    />
                )}
            </main>
        </>
    );
}

export default BookingContainer;