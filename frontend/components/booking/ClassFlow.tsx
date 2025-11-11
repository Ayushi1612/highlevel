'use client';

import { useMemo } from 'react';
import { Clock, Loader2, Users } from 'lucide-react';
import type { Config, CatalogItem, Session } from '@/types';
import { groupByDate, formatTime } from '@/lib/utils';
import LoadingSpinner from '../shared/LoadingSpinner';

interface Props {
    config: Config;
    selectedService: CatalogItem | null;
    setSelectedService: (service: CatalogItem | null) => void;
    selectedSession: Session | null;
    setSelectedSession: (session: Session | null) => void;
    sessions: Session[];
    dataLoading: boolean;
    onBook: () => void;
    bookingStatus: 'idle' | 'submitting' | 'success' | 'error';
}
const ClassFlow = ({
    config,
    selectedService,
    setSelectedService,
    selectedSession,
    setSelectedSession,
    sessions,
    dataLoading,
    onBook,
    bookingStatus,
}: Props) => {
    const groupedSessions = useMemo(() => {
        return groupByDate(sessions);
    }, [sessions]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" role="main">
            <section
                className="bg-white rounded-lg shadow-sm p-6"
                aria-labelledby="class-heading"
            >
                <h2 id="class-heading" className="text-lg font-semibold mb-4">
                    Choose a Class
                </h2>
                <div className="space-y-3" role="radiogroup" aria-label="Available classes">
                    {config.catalog.map((cls) => (
                        <button
                            key={cls.id}
                            onClick={() => {
                                setSelectedService(cls);
                                setSelectedSession(null);
                            }}
                            role="radio"
                            aria-checked={selectedService?.id === cls.id}
                            className={`w-full text-left p-4 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${selectedService?.id === cls.id
                                    ? 'border-current ring-2'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                            style={
                                selectedService?.id === cls.id
                                    ? {
                                        borderColor: 'var(--color-primary)',
                                        '--tw-ring-color': 'var(--color-primary)',
                                    } as any
                                    : {}
                            }
                        >
                            <div className="font-medium">{cls.name}</div>
                            <div className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                                <Clock className="w-4 h-4" aria-hidden="true" />
                                <span>{cls.durationMinutes} min</span>
                                <span>•</span>
                                <span>${cls.price}</span>
                                <span>•</span>
                                <Users className="w-4 h-4" aria-hidden="true" />
                                <span>{cls.seatsTotal} seats</span>
                            </div>
                        </button>
                    ))}
                </div>
            </section>
            <section
                className="bg-white rounded-lg shadow-sm p-6"
                aria-labelledby="session-heading"
            >
                <h2 id="session-heading" className="text-lg font-semibold mb-4">
                    {config.copy.sessionLabel || 'Select a session'}
                </h2>
                {!selectedService ? (
                    <p className="text-gray-400 text-sm" role="status">
                        Select a class first
                    </p>
                ) : dataLoading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto" role="region" aria-label="Available sessions">
                        {Object.entries(groupedSessions).map(([date, sessionsForDate]) => (
                            <div key={date}>
                                <div className="text-sm font-medium text-gray-700 mb-2">{date}</div>
                                <div className="space-y-2" role="radiogroup" aria-label={`Sessions for ${date}`}>
                                    {(sessionsForDate as Session[]).map((session) => {
                                        const seatsLeft = session.seatsTotal - session.seatsBooked;
                                        const isAvailable = seatsLeft > 0;
                                        return (
                                            <button
                                                key={session.id}
                                                onClick={() => setSelectedSession(session)}
                                                disabled={!isAvailable}
                                                role="radio"
                                                aria-checked={selectedSession?.id === session.id}
                                                aria-disabled={!isAvailable}
                                                aria-label={`${formatTime(session.start)}, ${seatsLeft} ${config.copy.seatsLeftLabel || 'seats left'}`}
                                                className={`w-full text-left p-3 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${selectedSession?.id === session.id
                                                        ? 'border-current ring-2'
                                                        : isAvailable
                                                            ? 'border-gray-200 hover:border-gray-300'
                                                            : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                                                    }`}
                                                style={
                                                    selectedSession?.id === session.id
                                                        ? {
                                                            borderColor: 'var(--color-primary)',
                                                            '--tw-ring-color': 'var(--color-primary)',
                                                        } as any
                                                        : {}
                                                }
                                            >
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="w-4 h-4 text-gray-400" aria-hidden="true" />
                                                        <span className="font-medium">{formatTime(session.start)}</span>
                                                    </div>
                                                    <span
                                                        className={`text-sm font-medium ${isAvailable ? 'text-green-600' : 'text-red-600'
                                                            }`}
                                                    >
                                                        {isAvailable
                                                            ? `${seatsLeft} ${config.copy.seatsLeftLabel || 'seats left'}`
                                                            : 'Full'}
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {selectedSession && (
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
                                <span>Joining...</span>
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

export default ClassFlow;