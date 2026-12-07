<template>
    <f7-sheet swipe-to-close swipe-handler=".swipe-handler"
              class="direction-a-custom-category-wizard-sheet"
              style="height: auto"
              :opened="show" @sheet:open="onSheetOpen" @sheet:closed="onSheetClosed">
        <f7-toolbar class="toolbar-with-swipe-handler">
            <div class="swipe-handler"></div>
            <div class="left">
                <f7-link sheet-close icon-f7="xmark" :aria-label="tt('Close')"></f7-link>
            </div>
            <div class="center direction-a-wizard-title">{{ wizardTitle }}</div>
            <div class="right"></div>
        </f7-toolbar>
        <f7-page-content class="margin-top no-padding-top">
            <div class="direction-a-wizard">
                <div class="direction-a-wizard-steps">
                    <span class="direction-a-wizard-step" :class="{ 'on': step === 1 }">1 {{ tt('Category Info') }}</span>
                    <span class="direction-a-wizard-step" :class="{ 'on': step === 2 }">2 {{ tt('Add Sub-categories') }}</span>
                </div>

                <!-- step 1: name, color and icon (also used in sub-category icon picking mode) -->
                <div class="direction-a-wizard-pane" v-if="step === 1">
                    <div class="direction-a-wizard-field" v-if="!pickingSubIcon">
                        <label class="direction-a-wizard-label">{{ tt('Category Name') }}</label>
                        <input class="direction-a-wizard-input" type="text" maxlength="24"
                               :placeholder="tt('Category Name')" v-model="name" />
                    </div>
                    <div class="direction-a-wizard-field" v-if="!pickingSubIcon">
                        <label class="direction-a-wizard-label">{{ tt('Color') }}</label>
                        <div class="direction-a-wizard-colors">
                            <button type="button" class="direction-a-wizard-color"
                                    :class="{ 'on': color === colorOption }"
                                    :style="{ background: colorOption }"
                                    :aria-label="colorOption"
                                    :key="colorOption"
                                    v-for="colorOption in allColors"
                                    @click="selectColor(colorOption)"></button>
                        </div>
                    </div>
                    <div class="direction-a-wizard-field">
                        <label class="direction-a-wizard-label">
                            {{ tt('Category Icon') }}
                            <span class="direction-a-wizard-label-hint">{{ tt('Category icon library') }}</span>
                        </label>
                        <div class="direction-a-emoji-pick">
                            <div class="direction-a-emoji-pick-bar">
                                <input class="direction-a-emoji-search" type="text"
                                       :placeholder="tt('Search icons')" v-model="searchContent" />
                            </div>
                            <div class="direction-a-emoji-tabs" v-if="!searchContent.trim()">
                                <button type="button" class="direction-a-emoji-tab"
                                        :class="{ 'on': activeGroupKey === group.key }"
                                        :key="group.key"
                                        v-for="group in allEmojiGroups"
                                        @click="activeGroupKey = group.key">{{ tiEmojiGroupLabel(group.label) }}</button>
                            </div>
                            <div class="direction-a-emoji-grid">
                                <button type="button" class="direction-a-emoji-cell"
                                        :class="{ 'on': isEmojiSelected(emojiId) }"
                                        :key="emojiId"
                                        v-for="emojiId in visibleEmojiIds"
                                        @click="selectEmoji(emojiId)">
                                    <svg viewBox="0 0 128 128" aria-hidden="true"><use :href="`#n3-${emojiId}`"></use></svg>
                                </button>
                                <div class="direction-a-emoji-empty" v-if="!visibleEmojiIds.length">{{ tt('No matching icons') }}</div>
                            </div>
                        </div>
                    </div>
                    <div class="direction-a-wizard-preview" v-if="!pickingSubIcon">
                        <span class="direction-a-wizard-preview-icon" :style="{ '--ebk-direction-a-category-color': color }">
                            <svg viewBox="0 0 128 128" aria-hidden="true"><use :href="`#n3-${icon}`"></use></svg>
                        </span>
                        <span class="direction-a-wizard-preview-name">{{ name.trim() || tt('Unnamed Category') }}</span>
                    </div>
                    <button type="button" class="direction-a-wizard-btn"
                            :disabled="!isStep1Valid"
                            v-if="!pickingSubIcon"
                            @click="goToStep2">{{ tt('Next: Add Sub-categories') }}</button>
                    <button type="button" class="direction-a-wizard-btn"
                            v-if="pickingSubIcon"
                            @click="backFromSubIconPicker">{{ tt('Use Selected Icon') }}</button>
                </div>

                <!-- step 2: sub-categories -->
                <div class="direction-a-wizard-pane" v-if="step === 2">
                    <p class="direction-a-wizard-tip">{{ tt('Sub-categories can also pick icons from the emoji library. Keep at least 1 and at most 8 sub-categories.') }}</p>
                    <div class="direction-a-wizard-subs">
                        <div class="direction-a-wizard-subrow" :key="index" v-for="(subCategory, index) in subCategories">
                            <button type="button" class="direction-a-wizard-subicon"
                                    :aria-label="tt('Category Icon')"
                                    @click="openSubCategoryIconPicker(index)">
                                <svg viewBox="0 0 128 128" aria-hidden="true"><use :href="`#n3-${subCategory.icon}`"></use></svg>
                            </button>
                            <input class="direction-a-wizard-subname" type="text" maxlength="24"
                                   :placeholder="tt('Sub-category name')" v-model="subCategory.name" />
                            <button type="button" class="direction-a-wizard-subdelete"
                                    :aria-label="tt('Delete')"
                                    v-if="subCategories.length > 1"
                                    @click="removeSubCategory(index)">&times;</button>
                        </div>
                    </div>
                    <button type="button" class="direction-a-wizard-addsub"
                            :disabled="subCategories.length >= CUSTOM_CATEGORY_MAX_SUB_CATEGORIES"
                            @click="addSubCategory">+ {{ tt('Add one more sub-category') }}</button>
                    <div class="direction-a-wizard-foot">
                        <button type="button" class="direction-a-wizard-btn ghost" @click="backToStep1">{{ tt('Back') }}</button>
                        <button type="button" class="direction-a-wizard-btn"
                                :class="{ 'disabled': submitting }"
                                :disabled="!isStep2Valid || submitting"
                                @click="createCategory">{{ tt('Create Category') }}</button>
                    </div>
                </div>
            </div>
        </f7-page-content>
    </f7-sheet>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { useI18n } from '@/locales/helpers.ts';
import { useCustomCategoryWizard, CUSTOM_CATEGORY_MAX_SUB_CATEGORIES } from '@/components/base/CustomCategoryWizardBase.ts';
import { createCustomCategoryWithSubCategories } from '@/components/base/DirectionACategoryPickerBase.ts';

import { useTransactionCategoriesStore } from '@/stores/transactionCategory.ts';

import type { CategoryType } from '@/core/category.ts';
import { TransactionCategory } from '@/models/transaction_category.ts';

import { ensureEmojiSprite } from '@/lib/emojiSprite.ts';
import { useI18nUIComponents, showLoading, hideLoading } from '@/lib/ui/mobile.ts';
import logger from '@/lib/logger.ts';

const props = defineProps<{
    show: boolean;
    categoryType: CategoryType;
}>();

const emit = defineEmits<{
    (e: 'update:show', value: boolean): void;
    (e: 'created', value: { primaryCategory: TransactionCategory, firstSubCategoryId: string }): void;
}>();

const { tt } = useI18n();
const { showToast } = useI18nUIComponents();

const transactionCategoriesStore = useTransactionCategoriesStore();

const {
    step,
    name,
    color,
    icon,
    subCategories,
    searchContent,
    activeGroupKey,
    pickingSubIcon,
    allEmojiGroups,
    allColors,
    visibleEmojiIds,
    isEmojiSelected,
    selectColor,
    selectEmoji,
    addSubCategory,
    removeSubCategory,
    openSubCategoryIconPicker,
    backFromSubIconPicker,
    goToStep2,
    backToStep1,
    isStep1Valid,
    isStep2Valid,
    finalSubCategories,
    reset
} = useCustomCategoryWizard();

ensureEmojiSprite();

const submitting = ref<boolean>(false);

const wizardTitle = computed<string>(() => {
    if (pickingSubIcon.value) {
        return tt('Pick Icon for Sub-category');
    }

    return tt('Create Custom Category');
});

// emoji group labels in the library are Chinese by design; translate common ones
function tiEmojiGroupLabel(label: string): string {
    return label;
}

function createCategory(): void {
    if (!isStep2Valid.value || submitting.value) {
        return;
    }

    submitting.value = true;
    showLoading(() => submitting.value);

    createCustomCategoryWithSubCategories(transactionCategoriesStore, props.categoryType, {
        name: name.value.trim(),
        color: color.value.replace(/^#/, ''),
        icon: `n3-${icon.value}`,
        subCategories: finalSubCategories.value.map(subCategory => ({
            name: subCategory.name,
            icon: `n3-${subCategory.icon}`
        }))
    }).then((primaryCategory) => {
        submitting.value = false;
        hideLoading();

        const firstSubCategoryId = primaryCategory.subCategories && primaryCategory.subCategories.length ? primaryCategory.subCategories[0]!.id : '';

        emit('created', {
            primaryCategory,
            firstSubCategoryId
        });
        emit('update:show', false);

        showToast('You have added a new category');
    }).catch(error => {
        submitting.value = false;
        hideLoading();

        logger.error('failed to create custom category', error);

        if (!error.processed) {
            showToast(error.message || error);
        }
    });
}

function onSheetOpen(): void {
    reset();
}

function onSheetClosed(): void {
    emit('update:show', false);
}
</script>

<style>
.direction-a-custom-category-wizard-sheet .direction-a-wizard-pane {
    max-height: min(420px, calc(92vh - 130px));
    padding-bottom: calc(var(--f7-safe-area-bottom) + 16px);
}

.direction-a-wizard-title {
    font-size: 14px;
    font-weight: 800;
}
</style>
