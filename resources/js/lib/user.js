// Shared helpers for rendering a user's avatar consistently wherever their
// name appears. Keeps initials + fallback colour logic in one place.

// Steps of the single brand accent rather than a rainbow of hues, so avatars
// stay individually recognisable without adding colors to the system.
const AVATAR_PALETTE = [
    'bg-primary/10 text-primary',
    'bg-primary/20 text-primary',
    'bg-primary/30 text-primary',
    'bg-primary text-primary-foreground',
    'bg-muted text-muted-foreground',
];

/**
 * Up to two uppercase initials derived from a display name.
 */
export function getInitials(name) {
    return (name || '?')
        .split(' ')
        .map((part) => part[0])
        .filter(Boolean)
        .slice(0, 2)
        .join('')
        .toUpperCase();
}

/**
 * Deterministic soft background + text colour for a user's initials fallback,
 * so the same person always renders the same colour.
 */
export function avatarColor(user) {
    const seed = String(user?.id ?? user?.name ?? '');
    let hash = 0;

    for (let index = 0; index < seed.length; index += 1) {
        hash = (hash * 31 + seed.charCodeAt(index)) | 0;
    }

    return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}
