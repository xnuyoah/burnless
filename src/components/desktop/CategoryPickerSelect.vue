<template>
    <v-select
        ref="categoryPickerSelect"
        persistent-placeholder
        :density="density"
        :variant="variant"
        :readonly="readonly"
        :disabled="disabled"
        :label="label"
        :menu-props="{ contentClass: 'direction-a-category-picker-menu' }"
        v-model="currentValue"
        v-model:menu="menuState"
        @update:menu="onMenuStateChanged"
    >
        <template #selection>
            <div class="d-flex align-center text-truncate cursor-pointer">
                <ItemIcon class="me-2" size="21.5px"
                          :icon-type="getCategoryIconType(selectedSubCategory.iconType)"
                          :icon-id="selectedSubCategory ? selectedSubCategory.icon : ''"
                          :color="selectedSubCategory ? selectedSubCategory.color : undefined"
                          v-if="selectedSubCategory" />
                <span class="text-truncate" v-if="hasSelection">{{ selectedPrimaryCategoryName }}</span>
                <v-icon class="icon-with-direction disabled" :icon="mdiChevronRight" size="23" v-if="hasSelection" />
                <span class="text-truncate" v-if="hasSelection">{{ selectedSubCategoryName }}</span>
                <span class="text-truncate" v-if="!hasSelection">{{ tt('None') }}</span>
            </div>
        </template>

        <template #no-data>
            <div class="direction-a-category-picker px-3 pt-1 pb-3">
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
        </template>
    </v-select>

    <custom-category-wizard-dialog :category-type="categoryType"
                                   v-model="showCustomCategoryWizard"
                                   @created="onCustomCategoryCreated">
    </custom-category-wizard-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { useI18n } from '@/locales/helpers.ts';
import { useDirectionACategoryPickerBase, isEmojiCategoryIcon } from '@/components/base/DirectionACategoryPickerBase.ts';

import type { CategoryType } from '@/core/category.ts';
import { TransactionCategory } from '@/models/transaction_category.ts';

import { getCategoryIconType } from '@/lib/icon.ts';
import type { ComponentDensity, InputVariant } from '@/lib/ui/desktop.ts';

import EmojiIcon from '@/components/base/EmojiIcon.vue';
import ItemIcon from '@/components/desktop/ItemIcon.vue';
import CustomCategoryWizardDialog from '@/components/desktop/CustomCategoryWizardDialog.vue';

import {
    mdiChevronRight
} from '@mdi/js';

const props = defineProps<{
    modelValue: string;
    categoryType: CategoryType;
    items?: TransactionCategory[];
    density?: ComponentDensity;
    variant?: InputVariant;
    disabled?: boolean;
    readonly?: boolean;
    label?: string;
}>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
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

const menuState = ref<boolean>(false);
const showCustomCategoryWizard = ref<boolean>(false);

const currentValue = computed<string>({
    get: () => props.modelValue,
    set: (value) => {
        emit('update:modelValue', value);
    }
});

const selectedSubCategory = computed<TransactionCategory | null>(() => {
    const primary = activePrimaryCategoryForSelection.value;

    if (!primary || !primary.subCategories) {
        return null;
    }

    for (const subCategory of primary.subCategories) {
        if (subCategory.id === props.modelValue) {
            return subCategory;
        }
    }

    return null;
});

// find the primary owning the currently selected sub-category, independent of strip expansion state
const activePrimaryCategoryForSelection = computed<TransactionCategory | null>(() => {
    if (!props.items) {
        return null;
    }

    for (const primary of props.items) {
        if (!primary.subCategories) {
            continue;
        }

        for (const subCategory of primary.subCategories) {
            if (subCategory.id === props.modelValue) {
                return primary;
            }
        }
    }

    return null;
});

function onPrimaryClicked(primary: TransactionCategory): void {
    const firstVisibleSubCategoryId = selectPrimaryCategory(primary);

    if (firstVisibleSubCategoryId) {
        emit('update:modelValue', firstVisibleSubCategoryId);
    }
}

function onSubCategoryClicked(subCategory: TransactionCategory): void {
    emit('update:modelValue', subCategory.id);
    menuState.value = false;
}

function onCustomCategoryCreated({ primaryCategory, firstSubCategoryId }: { primaryCategory: TransactionCategory, firstSubCategoryId: string }): void {
    activePrimaryId.value = primaryCategory.id;

    if (firstSubCategoryId) {
        emit('update:modelValue', firstSubCategoryId);
        menuState.value = false;
    }
}

function onMenuStateChanged(state: boolean): void {
    if (state) {
        syncStateWithValue();
    }
}
</script>

<style>
.direction-a-category-picker-menu {
    max-height: inherit !important;
}

.direction-a-category-picker-menu > .v-list {
    padding: 0;
}
</style>
