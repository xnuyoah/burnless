<template>
    <f7-sheet swipe-to-close swipe-handler=".swipe-handler"
              class="direction-a-category-picker-sheet"
              style="height: auto"
              :opened="show" @sheet:open="onSheetOpen" @sheet:closed="onSheetClosed">
        <f7-toolbar class="toolbar-with-swipe-handler">
            <div class="swipe-handler"></div>
            <div class="left">
                <f7-link sheet-close icon-f7="xmark" :aria-label="tt('Close')"></f7-link>
            </div>
        </f7-toolbar>
        <f7-page-content class="margin-top no-padding-top">
            <div class="direction-a-category-picker padding-horizontal padding-bottom">
                <div class="direction-a-picker-cap">
                    <span class="direction-a-picker-cap-label">{{ tt('Primary Category') }}</span>
                    <span class="direction-a-current-cat" v-if="hasSelection">{{ selectedPrimaryCategoryName }} · {{ selectedSubCategoryName }}</span>
                </div>
                <div class="direction-a-primary-strip">
                    <button type="button"
                            class="direction-a-primary-tile"
                            :class="{ 'on': activePrimaryCategory && activePrimaryCategory.id === primary.id }"
                            :style="{ '--ebk-direction-a-category-color': `#${primary.color}` }"
                            :key="primary.id"
                            v-for="primary in visiblePrimaryCategories"
                            @click="onPrimaryClicked(primary)">
                        <span class="direction-a-tile-icon">
                            <EmojiIcon :icon-id="primary.icon" v-if="isEmojiCategoryIcon(primary)"></EmojiIcon>
                            <ItemIcon :icon-type="getCategoryIconType(primary.iconType)" :icon-id="primary.icon" size="21px" v-else></ItemIcon>
                        </span>
                        <span class="direction-a-tile-name">{{ primary.name }}</span>
                    </button>
                    <button type="button"
                            class="direction-a-primary-tile direction-a-primary-tile-add"
                            style="--ebk-direction-a-category-color: #58cc02"
                            :aria-label="tt('Create Custom Category')"
                            @click="showCustomCategoryWizard = true">
                        <span class="direction-a-tile-icon">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5.5v13M5.5 12h13"/></svg>
                        </span>
                        <span class="direction-a-tile-name">{{ tt('Custom Category') }}</span>
                    </button>
                </div>
                <div class="direction-a-picker-cap">
                    <span class="direction-a-picker-cap-label">{{ tt('Secondary Category') }}</span>
                </div>
                <div class="direction-a-secondary-grid" v-if="visibleSubCategories.length">
                    <button type="button"
                            class="direction-a-secondary-tile"
                            :class="{ 'on': isSubCategorySelected(subCategory) }"
                            :key="subCategory.id"
                            v-for="subCategory in visibleSubCategories"
                            @click="onSubCategoryClicked(subCategory)">
                        <span class="direction-a-tile-icon">
                            <EmojiIcon :icon-id="subCategory.icon" v-if="isEmojiCategoryIcon(subCategory)"></EmojiIcon>
                            <ItemIcon :icon-type="getCategoryIconType(subCategory.iconType)" :icon-id="subCategory.icon" size="22px" v-else></ItemIcon>
                        </span>
                        <span class="direction-a-tile-name">{{ subCategory.name }}</span>
                    </button>
                </div>
                <div class="direction-a-picker-empty" v-else>{{ tt('No available category') }}</div>
            </div>
        </f7-page-content>

        <custom-category-wizard-sheet :category-type="categoryType"
                                      v-model:show="showCustomCategoryWizard"
                                      @created="onCustomCategoryCreated">
        </custom-category-wizard-sheet>
    </f7-sheet>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import { useI18n } from '@/locales/helpers.ts';
import { useDirectionACategoryPickerBase, isEmojiCategoryIcon } from '@/components/base/DirectionACategoryPickerBase.ts';

import type { CategoryType } from '@/core/category.ts';
import { TransactionCategory } from '@/models/transaction_category.ts';

import { getCategoryIconType } from '@/lib/icon.ts';

import EmojiIcon from '@/components/base/EmojiIcon.vue';
import ItemIcon from '@/components/mobile/ItemIcon.vue';
import CustomCategoryWizardSheet from '@/components/mobile/CustomCategoryWizardSheet.vue';

const props = defineProps<{
    modelValue: string;
    show: boolean;
    categoryType: CategoryType;
    items?: TransactionCategory[];
}>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'update:show', value: boolean): void;
}>();

const { tt } = useI18n();

const {
    visiblePrimaryCategories,
    activePrimaryCategory,
    activePrimaryId,
    visibleSubCategories,
    selectedPrimaryCategoryName,
    selectedSubCategoryName,
    hasSelection,
    selectPrimaryCategory,
    isSubCategorySelected,
    syncStateWithValue
} = useDirectionACategoryPickerBase(props);

const showCustomCategoryWizard = ref<boolean>(false);

function onPrimaryClicked(primary: TransactionCategory): void {
    const firstVisibleSubCategoryId = selectPrimaryCategory(primary);

    if (firstVisibleSubCategoryId) {
        emit('update:modelValue', firstVisibleSubCategoryId);
    }
}

function onSubCategoryClicked(subCategory: TransactionCategory): void {
    emit('update:modelValue', subCategory.id);
    emit('update:show', false);
}

function onCustomCategoryCreated({ primaryCategory, firstSubCategoryId }: { primaryCategory: TransactionCategory, firstSubCategoryId: string }): void {
    activePrimaryId.value = primaryCategory.id;

    if (firstSubCategoryId) {
        emit('update:modelValue', firstSubCategoryId);
        emit('update:show', false);
    }
}

function onSheetOpen(): void {
    syncStateWithValue();
}

function onSheetClosed(): void {
    emit('update:show', false);
}
</script>

<style>
.direction-a-category-picker-sheet .direction-a-primary-strip {
    padding-bottom: 4px;
}

.direction-a-category-picker-sheet .direction-a-category-picker {
    padding-bottom: calc(var(--f7-safe-area-bottom) + 8px);
}
</style>
