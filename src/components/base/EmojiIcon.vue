<template>
    <span class="direction-a-emoji-icon" :style="iconStyle" role="img" aria-hidden="true">
        <svg viewBox="0 0 128 128"><use :href="symbolHref"></use></svg>
    </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { emojiIconIdToSymbolId, ensureEmojiSprite } from '@/lib/emojiSprite.ts';

const props = defineProps<{
    iconId: string;
    size?: string | number;
}>();

ensureEmojiSprite();

const symbolHref = computed<string>(() => `#${emojiIconIdToSymbolId(props.iconId)}`);

const iconStyle = computed<Record<string, string>>(() => {
    const style: Record<string, string> = {};

    if (!props.size) {
        return style;
    }

    const size = typeof props.size === 'number' ? `${props.size}px` : props.size;

    style['width'] = size;
    style['height'] = size;

    return style;
});
</script>

<style>
.direction-a-emoji-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    line-height: 1;
}

.direction-a-emoji-icon svg {
    width: 100%;
    height: 100%;
    display: block;
    stroke: none;
    fill: none;
}
</style>
