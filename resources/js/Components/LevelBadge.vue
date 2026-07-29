<script setup>
import { computed } from 'vue';

const props = defineProps({
    level: {
        type: String,
        required: true,
    },
});

// Levels are ordinal, so they ramp in intensity of the single brand accent
// rather than switching hue. Full static class strings so Tailwind v4 keeps them.
const STYLES = {
    Beginner: 'bg-muted text-muted-foreground ring-border',
    Intermediate: 'bg-primary/10 text-primary ring-primary/20',
    Advanced: 'bg-primary text-primary-foreground ring-primary',
};

const fallback = 'bg-muted text-muted-foreground ring-border';

const classes = computed(() => STYLES[props.level] ?? fallback);
</script>

<template>
    <span
        :class="classes"
        class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset"
    >
        <span class="size-1.5 rounded-full bg-current opacity-70" />
        {{ level }}
    </span>
</template>
