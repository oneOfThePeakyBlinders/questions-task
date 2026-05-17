export function parseCommaSeparatedInts(value: string | null): number[] {
    if (!value) return [];
    return value
        .split(',')
        .map(part => Number.parseInt(part.trim(), 10))
        .filter(n => Number.isFinite(n));
}

export function parsePositiveInt(value: string | null, fallback: number): number {
    const n = Number.parseInt(value ?? '', 10);
    return Number.isFinite(n) && n > 0 ? n : fallback;
}
