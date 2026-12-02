import { useSyncExternalStore } from 'react';

export type ResolvedAppearance = 'light' | 'dark';
export type Appearance = ResolvedAppearance | 'system';

type Theme = {
    readonly appearance: Appearance;
    readonly resolvedAppearance: ResolvedAppearance;
};

export type UseAppearanceReturn = Theme & {
    readonly updateAppearance: (mode: Appearance) => void;
};

const listeners = new Set<() => void>();
const defaultTheme: Theme = { appearance: 'system', resolvedAppearance: 'light' };
let currentTheme = defaultTheme;

function parseAppearance(value: string | null | undefined): Appearance {
    return value === 'dark' || value === 'light' ? value : 'system';
}

function applyTheme(appearance: Appearance): void {
    const dark =
        appearance === 'dark' || (appearance === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const resolvedAppearance = dark ? 'dark' : 'light';
    const root = document.documentElement;
    root.dataset.appearance = appearance;
    root.classList.toggle('dark', dark);
    root.style.colorScheme = resolvedAppearance;

    if (currentTheme.appearance !== appearance || currentTheme.resolvedAppearance !== resolvedAppearance) {
        currentTheme = { appearance, resolvedAppearance };
        listeners.forEach((listener) => listener());
    }
}

function restoreTheme(): void {
    const stored = localStorage.getItem('appearance');
    const appearance = parseAppearance(stored);
    if (stored === appearance) {
        applyTheme(appearance);
    } else {
        updateAppearance(appearance);
    }
}

function handleStorage(event: StorageEvent): void {
    if (event.storageArea === localStorage && (event.key === 'appearance' || event.key === null)) {
        applyTheme(parseAppearance(localStorage.getItem('appearance')));
    }
}

function updateAppearance(mode: Appearance): void {
    localStorage.setItem('appearance', mode);
    document.cookie = `appearance=${mode};path=/;max-age=31536000;SameSite=Lax`;
    applyTheme(mode);
}

export function initializeTheme(): void {
    if (typeof window === 'undefined') {
        return;
    }

    restoreTheme();
    window.addEventListener('storage', handleStorage);
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) restoreTheme();
    });
    window
        .matchMedia('(prefers-color-scheme: dark)')
        .addEventListener('change', () => applyTheme(currentTheme.appearance));
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useAppearance(): UseAppearanceReturn {
    const theme = useSyncExternalStore(
        subscribe,
        () => currentTheme,
        () => defaultTheme,
    );
    return { ...theme, updateAppearance };
}
