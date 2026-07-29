<script setup>
import { computed } from 'vue';

const props = defineProps({
    status: {
        type: String,
        required: true,
    },
});

// Only live/positive states earn the success color and only problem states earn
// destructive; everything else is neutral or the brand accent. Full static class
// strings so Tailwind v4 keeps them.
const STYLES = {
    Active: 'bg-success/12 text-success ring-success/25',
    Completed: 'bg-primary/10 text-primary ring-primary/20',
    Dropped: 'bg-muted text-muted-foreground ring-border',
    Suspended: 'bg-destructive/12 text-destructive ring-destructive/25',
    Draft: 'bg-muted text-muted-foreground ring-border',
    Published: 'bg-success/12 text-success ring-success/25',
    Archived: 'bg-muted text-muted-foreground ring-border',
};

const fallback = 'bg-muted text-muted-foreground ring-border';

const classes = computed(() => STYLES[props.status] ?? fallback);
</script>

<template>
    <span
        :class="classes"
        class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset"
    >
        {{ status }}
    </span>
</template>
