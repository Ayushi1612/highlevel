export interface Config {
    vertical: 'salon' | 'class' | 'rental';
    branding: {
        name: string;
        theme: {
            primary: string;
            background: string;
            text: string;
        };
    };
    timeScale: 'time' | 'date';
    slotIntervalMinutes?: number;
    catalog: CatalogItem[];
    resources: Resource[];
    capacityModel: string;
    constraints: Constraints;
    policies: Policies;
    copy: Copy;
    layout: Layout;
    availability: {
        endpoint: string;
        queryMap: Record<string, string>;
    };
    booking: {
        endpoint: string;
    };
}

export interface CatalogItem {
    id: string;
    type: string;
    name: string;
    durationMinutes?: number;
    bufferBeforeMinutes?: number;
    bufferAfterMinutes?: number;
    price?: number;
    pricePerNight?: number;
    seatsTotal?: number;
    inventory?: number;
}

export interface Resource {
    id: string;
    kind: 'provider' | 'room';
    name: string;
}

export interface Constraints {
    leadTimeMinutes: number;
    minHorizonDays: number;
    maxHorizonDays: number;
    allowOverlap: boolean;
    allowPast: boolean;
}

export interface Policies {
    waitlist: boolean;
    minNights?: number;
    maxNights?: number;
    cancellationCutoffMinutes?: number;
}

export interface Copy {
    cta: string;
    [key: string]: string;
}

export interface Layout {
    flow: string[];
    variant: string;
}

export interface TimeSlot {
    start: string;
    end: string;
    available: boolean;
    capacityRemaining: number;
}

export interface Session {
    id: string;
    classId: string;
    start: string;
    end: string;
    seatsTotal: number;
    seatsBooked: number;
}

export interface InventoryDay {
    date: string;
    availableCount: number;
}

export interface BookingPayload {
    vertical: string;
    reqId: string;
    selection: any;
    capacityRemaining?: number;
}

export interface BookingResponse {
    bookingId: string;
    status: 'confirmed' | 'rejected';
    reqId: string;
}

export interface Config {
    vertical: 'salon' | 'class' | 'rental';
    branding: {
        name: string;
        theme: {
            primary: string;
            background: string;
            text: string;
        };
    };
    timeScale: 'time' | 'date';
    slotIntervalMinutes?: number;
    catalog: CatalogItem[];
    resources: Resource[];
    capacityModel: string;
    constraints: Constraints;
    policies: Policies;
    copy: Copy;
    layout: Layout;
    availability: {
        endpoint: string;
        queryMap: Record<string, string>;
    };
    booking: {
        endpoint: string;
    };
}

// Alias for Config (if you prefer BookingConfig name)
export type BookingConfig = Config;

export interface CatalogItem {
    id: string;
    type: string;
    name: string;
    durationMinutes?: number;
    bufferBeforeMinutes?: number;
    bufferAfterMinutes?: number;
    price?: number;
    pricePerNight?: number;
    seatsTotal?: number;
    inventory?: number;
}

export interface Resource {
    id: string;
    kind: 'provider' | 'room';
    name: string;
}

export interface Constraints {
    leadTimeMinutes: number;
    minHorizonDays: number;
    maxHorizonDays: number;
    allowOverlap: boolean;
    allowPast: boolean;
}

export interface Policies {
    waitlist: boolean;
    minNights?: number;
    maxNights?: number;
    cancellationCutoffMinutes?: number;
}

export interface Layout {
    flow: string[];
    variant: string;
}

export interface TimeSlot {
    start: string;
    end: string;
    available: boolean;
    capacityRemaining: number;
}

export interface Session {
    id: string;
    classId: string;
    start: string;
    end: string;
    seatsTotal: number;
    seatsBooked: number;
}

export interface InventoryDay {
    date: string;
    availableCount: number;
}

export interface BookingPayload {
    vertical: string;
    reqId: string;
    selection: any;
    capacityRemaining?: number;
}

export interface BookingResponse {
    bookingId: string;
    status: 'confirmed' | 'rejected';
    reqId: string;
}

// Booking Status Type
export type BookingStatus = 'idle' | 'submitting' | 'success' | 'error';

// Selection State Types
export interface SalonSelection {
    service: CatalogItem | null;
    provider: Resource | null;
    timeSlot: TimeSlot | null;
}

export interface ClassSelection {
    service: CatalogItem | null;
    session: Session | null;
}

export interface RentalSelection {
    item: CatalogItem | null;
    dateRange: {
        start: string;
        end: string;
    } | null;
}

// Union type for all selections
export type BookingSelection = SalonSelection | ClassSelection | RentalSelection;