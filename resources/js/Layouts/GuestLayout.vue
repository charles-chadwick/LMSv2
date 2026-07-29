<script setup>
import { Link } from '@inertiajs/vue3';
</script>

<template>
    <div class="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-foreground">
        <Link href="/" class="mb-6 flex items-center gap-2.5 text-xl font-semibold">
            <span class="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                L
            </span>
            LMS
        </Link>

        <div class="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">
            <slot />
        </div>
    </div>
</template>
