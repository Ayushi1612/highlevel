import type { Config } from '@/types';

export function applyTheme(theme: Config['branding']['theme']) {
    if (typeof document === 'undefined') return;

    document.documentElement.style.setProperty('--color-primary', theme.primary);
    document.documentElement.style.setProperty('--color-background', theme.background);
    document.documentElement.style.setProperty('--color-text', theme.text);
}

export function formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString([], {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
    });
}

export function calculateNights(startDate: string, endDate: string): number {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
}

export function groupByDate<T extends { start?: string; date?: string }>(
    items: T[]
): Record<string, T[]> {
    return items.reduce((acc, item) => {
        const dateStr = item.start || item.date;
        if (!dateStr) return acc;

        const date = new Date(dateStr).toLocaleDateString();
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push(item);
        return acc;
    }, {} as Record<string, T[]>);
}

export function cn(...classes: (string | boolean | undefined)[]): string {
    return classes.filter(Boolean).join(' ');
}