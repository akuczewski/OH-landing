// Prosty limit prób na instancję serwera (ochrona formularzy przed zalewem zgłoszeń z jednego IP).
// Każdy formularz tworzy własny limiter, żeby zapisy w jednym nie blokowały drugiego.

export function createRateLimiter({ windowMs, max }: { windowMs: number; max: number }) {
    const attempts = new Map<string, number[]>();
    return function rateLimited(ip: string): boolean {
        const now = Date.now();
        const recent = (attempts.get(ip) ?? []).filter((t) => now - t < windowMs);
        recent.push(now);
        attempts.set(ip, recent);
        if (attempts.size > 5000) attempts.clear();
        return recent.length > max;
    };
}
