import { usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

/**
 * Sections no longer carry their own hue — the app uses one brand accent
 * (`--primary`) plus neutrals, so a section only contributes its label. The
 * shared style strings stay static so the Tailwind v4 compiler keeps them.
 *
 * @typedef {object} SectionTheme
 * @property {string} key
 * @property {string} label
 * @property {string} text        Foreground accent (on light surfaces)
 * @property {string} solid       Solid button/background with hover
 * @property {string} soft        Tinted pill/badge background + text
 * @property {string} ring        Focus ring color
 * @property {string} accent      Thin accent line / brand dot background
 * @property {string} gradient    From/to stops for hero + header bands
 * @property {string} icon        Tinted icon chip background + text
 * @property {string} hoverBorder Card hover border tint
 */

/** Shared accent styling applied to every section. */
const ACCENT = {
    text: 'text-primary',
    solid: 'bg-primary text-primary-foreground hover:bg-primary/90',
    soft: 'bg-primary/10 text-primary',
    ring: 'focus-visible:ring-ring',
    accent: 'bg-primary',
    gradient: 'from-primary to-primary/70',
    icon: 'bg-primary/10 text-primary',
    hoverBorder: 'hover:border-primary/40',
};

/** @type {Record<string, SectionTheme>} */
const THEMES = {
    home: { key: 'home', label: 'Home', ...ACCENT },
    browse: { key: 'browse', label: 'Browse', ...ACCENT },
    my: { key: 'my', label: 'My Courses', ...ACCENT },
    manage: { key: 'manage', label: 'Courses', ...ACCENT },
    users: { key: 'users', label: 'Users', ...ACCENT },
};

/**
 * Resolve a section key from a live pathname. Matched against the reactive
 * Inertia page URL (Ziggy's route().current() is pinned to the boot URL in
 * this SPA and would not update on client-side visits).
 *
 * @param {string} pathname
 * @returns {string}
 */
function sectionForPath(pathname) {
    if (pathname.startsWith('/catalog')) {
        return 'browse';
    }
    if (pathname.startsWith('/my-courses') || pathname.startsWith('/learn')) {
        return 'my';
    }
    if (pathname.startsWith('/users')) {
        return 'users';
    }
    if (pathname.startsWith('/courses')) {
        return 'manage';
    }
    return 'home';
}

/**
 * Expose the active section key and its color theme, recomputed on navigation.
 *
 * @returns {{ section: import('vue').ComputedRef<string>, theme: import('vue').ComputedRef<SectionTheme> }}
 */
export function useSectionTheme() {
    const page = usePage();

    const section = computed(() => sectionForPath((page.url || '/').split('?')[0]));
    const theme = computed(() => THEMES[section.value]);

    return { section, theme };
}

export { THEMES };
