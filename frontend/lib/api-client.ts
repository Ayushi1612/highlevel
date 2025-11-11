import { logger, generateRequestId } from './logger';
import type { BookingPayload, BookingResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5050';

export class APIError extends Error {
    constructor(
        message: string,
        public status: number,
        public reqId?: string
    ) {
        super(message);
        this.name = 'APIError';
    }
}

async function fetchWithRetry(
    url: string,
    options: RequestInit = {},
    reqId: string,
    retries = 2
): Promise<Response> {
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    'x-request-id': reqId,
                    ...options.headers,
                },
            });
            if (!response.ok && attempt < retries) {
                logger.warn('api_retry', {
                    reqId,
                    url,
                    status: response.status,
                    attempt: attempt + 1,
                });
                await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
                continue;
            }
            return response;
        } catch (error) {
            if (attempt === retries) {
                throw error;
            }
            logger.warn('api_retry_network_error', {
                reqId,
                url,
                error: String(error),
                attempt: attempt + 1,
            });
            await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
        }
    }
    throw new Error('Max retries exceeded');
}

export async function fetchAvailability(params: {
    serviceId: string;
    providerId: string;
    start: string;
    end: string;
}) {
    const reqId = generateRequestId();
    const queryParams = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}/api/availability?${queryParams}`;

    logger.info('availability_fetch_start', { reqId, params });
    try {
        const response = await fetchWithRetry(url, {}, reqId);
        if (!response.ok) {
            throw new APIError(
                `Failed to fetch availability: ${response.status}`,
                response.status,
                reqId
            );
        }
        const data = await response.json();
        logger.info('availability_fetch_success', { reqId });
        return data;
    } catch (error) {
        logger.error('availability_fetch_error', { reqId, error: String(error) });
        throw error;
    }
}

export async function fetchSessions(params: {
    classId: string;
    start: string;
    end?: string;
}) {
    const reqId = generateRequestId();
    const queryParams = new URLSearchParams(params as any).toString();
    const url = `${API_BASE_URL}/api/sessions?${queryParams}`;
    logger.info('sessions_fetch_start', { reqId, params });

    try {
        const response = await fetchWithRetry(url, {}, reqId);
        if (!response.ok) {
            throw new APIError(
                `Failed to fetch sessions: ${response.status}`,
                response.status,
                reqId
            );
        }
        const data = await response.json();
        logger.info('sessions_fetch_success', { reqId });
        return data;
    } catch (error) {
        logger.error('sessions_fetch_error', { reqId, error: String(error) });
        throw error;
    }
}

export async function fetchInventory(params: {
    itemId: string;
    startDate: string;
    endDate: string;
}) {
    const reqId = generateRequestId();
    const queryParams = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}/api/inventory?${queryParams}`;
    logger.info('inventory_fetch_start', { reqId, params });

    try {
        const response = await fetchWithRetry(url, {}, reqId);
        if (!response.ok) {
            throw new APIError(
                `Failed to fetch inventory: ${response.status}`,
                response.status,
                reqId
            );
        }
        const data = await response.json();
        logger.info('inventory_fetch_success', { reqId });
        return data;
    } catch (error) {
        logger.error('inventory_fetch_error', { reqId, error: String(error) });
        throw error;
    }
}

// Create booking
export async function createBooking(
    payload: BookingPayload
): Promise<BookingResponse> {
    const reqId = payload.reqId || generateRequestId();
    const url = `${API_BASE_URL}/api/book`;
    logger.info('booking_attempt', { reqId, vertical: payload.vertical });

    try {
        const response = await fetchWithRetry(
            url,
            {
                method: 'POST',
                body: JSON.stringify(payload),
            },
            reqId
        );

        if (!response.ok) {
            throw new APIError(
                `Booking failed: ${response.status}`,
                response.status,
                reqId
            );
        }

        const data: BookingResponse = await response.json();
        if (data.status === 'confirmed') {
            logger.info('booking_success', { reqId, bookingId: data.bookingId });
        } else {
            logger.warn('booking_rejected', { reqId, status: data.status });
        }
        return data;
    } catch (error) {
        logger.error('booking_error', { reqId, error: String(error) });
        throw error;
    }
}