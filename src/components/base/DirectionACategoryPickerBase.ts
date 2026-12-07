import { computed, ref } from 'vue';
import type { ComputedRef, Ref } from 'vue';

import { useTransactionCategoriesStore } from '@/stores/transactionCategory.ts';

import type { CategoryType } from '@/core/category.ts';

import { TransactionCategory } from '@/models/transaction_category.ts';
import { IconType } from '@/core/icon.ts';

import { generateRandomUUID } from '@/lib/misc.ts';
import { emojiSymbolToIconId } from '@/consts/emojiIconIds.ts';

export interface DirectionACategoryPickerProps {
    modelValue: string;
    items?: TransactionCategory[];
}

export interface DraftSubCategory {
    name: string;
    icon: string;
}

export interface DraftCustomCategory {
    name: string;
    color: string;
    icon: string;
    subCategories: DraftSubCategory[];
}

export interface DirectionACategoryPickerBase {
    visiblePrimaryCategories: ComputedRef<TransactionCategory[]>;
    activePrimaryCategory: ComputedRef<TransactionCategory | null>;
    activePrimaryId: Ref<string>;
    visibleSubCategories: ComputedRef<TransactionCategory[]>;
    selectedPrimaryCategoryName: ComputedRef<string>;
    selectedSubCategoryName: ComputedRef<string>;
    hasSelection: ComputedRef<boolean>;
    selectPrimaryCategory: (primary: TransactionCategory) => string;
    isSubCategorySelected: (subCategory: TransactionCategory) => boolean;
    syncStateWithValue: () => void;
}

// Shared logic for the Direction A two-level transaction category picker.
// `modelValue` is always the id of the selected secondary category.
export function useDirectionACategoryPickerBase(props: DirectionACategoryPickerProps): DirectionACategoryPickerBase {
    const visiblePrimaryCategories = computed<TransactionCategory[]>(() => {
        const ret: TransactionCategory[] = [];

        if (!props.items) {
            return ret;
        }

        for (const category of props.items) {
            if (category.hidden) {
                continue;
            }

            ret.push(category);
        }

        return ret;
    });

    function getPrimaryCategoryOfSub(subCategoryId: string | undefined | null): TransactionCategory | null {
        if (!subCategoryId) {
            return null;
        }

        for (const primary of visiblePrimaryCategories.value) {
            if (!primary.subCategories) {
                continue;
            }

            for (const subCategory of primary.subCategories) {
                if (subCategory.id === subCategoryId) {
                    return primary;
                }
            }
        }

        return null;
    }

    const activePrimaryId = ref<string>('');

    const activePrimaryCategory = computed<TransactionCategory | null>(() => {
        if (activePrimaryId.value) {
            for (const primary of visiblePrimaryCategories.value) {
                if (primary.id === activePrimaryId.value) {
                    return primary;
                }
            }
        }

        return getPrimaryCategoryOfSub(props.modelValue) ?? visiblePrimaryCategories.value[0] ?? null;
    });

    const visibleSubCategories = computed<TransactionCategory[]>(() => {
        const primary = activePrimaryCategory.value;
        const ret: TransactionCategory[] = [];

        if (!primary || !primary.subCategories) {
            return ret;
        }

        for (const subCategory of primary.subCategories) {
            if (subCategory.hidden) {
                continue;
            }

            ret.push(subCategory);
        }

        return ret;
    });

    const selectedPrimaryCategoryName = computed<string>(() => {
        const primary = getPrimaryCategoryOfSub(props.modelValue);
        return primary ? primary.name : '';
    });

    const selectedSubCategoryName = computed<string>(() => {
        const primary = getPrimaryCategoryOfSub(props.modelValue);

        if (!primary || !primary.subCategories) {
            return '';
        }

        for (const subCategory of primary.subCategories) {
            if (subCategory.id === props.modelValue) {
                return subCategory.name;
            }
        }

        return '';
    });

    const hasSelection = computed<boolean>(() => !!selectedSubCategoryName.value);

    function selectPrimaryCategory(primary: TransactionCategory): string {
        activePrimaryId.value = primary.id;

        const subCategories = primary.subCategories ?? [];

        for (const subCategory of subCategories) {
            if (!subCategory.hidden) {
                return subCategory.id;
            }
        }

        return '';
    }

    function isSubCategorySelected(subCategory: TransactionCategory): boolean {
        return subCategory.id === props.modelValue;
    }

    // Re-sync the expanded primary category with the current value,
    // called when the picker is opened.
    function syncStateWithValue(): void {
        activePrimaryId.value = '';
    }

    return {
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
    };
}

type TransactionCategoriesStore = ReturnType<typeof useTransactionCategoriesStore>;

// Creates a custom primary category together with its sub-categories.
// Emoji symbol ids in the draft are encoded as numeric icon ids here because
// the backend stores the icon as int64 (see consts/emojiIconIds.ts).
// Resolves with the created primary category (sub-categories filled in).
export async function createCustomCategoryWithSubCategories(transactionCategoriesStore: TransactionCategoriesStore, categoryType: CategoryType, draft: DraftCustomCategory): Promise<TransactionCategory> {
    const primaryCategory = TransactionCategory.createNewCategory(categoryType, '0');

    primaryCategory.name = draft.name;
    primaryCategory.icon = emojiSymbolToIconId(draft.icon);
    primaryCategory.iconType = IconType.System;
    primaryCategory.color = draft.color;

    const savedPrimary = await transactionCategoriesStore.saveCategory({
        category: primaryCategory,
        isEdit: false,
        clientSessionId: generateRandomUUID()
    });

    const savedSubCategories: TransactionCategory[] = [];

    for (const draftSubCategory of draft.subCategories) {
        const subCategory = TransactionCategory.createNewCategory(categoryType, savedPrimary.id);

        subCategory.name = draftSubCategory.name;
        subCategory.icon = emojiSymbolToIconId(draftSubCategory.icon);
        subCategory.iconType = IconType.System;
        subCategory.color = draft.color;

        savedSubCategories.push(await transactionCategoriesStore.saveCategory({
            category: subCategory,
            isEdit: false,
            clientSessionId: generateRandomUUID()
        }));
    }

    savedPrimary.subCategories = savedSubCategories;

    return savedPrimary;
}
