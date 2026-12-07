import { computed, ref } from 'vue';
import type { ComputedRef, Ref } from 'vue';

import { useTransactionCategoriesStore } from '@/stores/transactionCategory.ts';

import type { CategoryType } from '@/core/category.ts';

import { TransactionCategory } from '@/models/transaction_category.ts';
import type { TransactionCategoryCreateRequest, TransactionCategoryCreateWithSubCategories } from '@/models/transaction_category.ts';
import { IconType } from '@/core/icon.ts';

import { emojiSymbolToIconId } from '@/consts/emojiIconIds.ts';
import { isEmojiIconId } from '@/lib/emojiSprite.ts';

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

    // Finds the primary owning the selected sub-category across all items,
    // including hidden categories. Transactions may still reference categories
    // that were hidden later, and the selection display must resolve them,
    // like getTransactionPrimaryCategoryName does.
    function getPrimaryCategoryOfSubIncludingHidden(subCategoryId: string | undefined | null): TransactionCategory | null {
        if (!subCategoryId || !props.items) {
            return null;
        }

        for (const primary of props.items) {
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
        const primary = getPrimaryCategoryOfSubIncludingHidden(props.modelValue);
        return primary ? primary.name : '';
    });

    const selectedSubCategoryName = computed<string>(() => {
        const primary = getPrimaryCategoryOfSubIncludingHidden(props.modelValue);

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

// Emoji icons only exist for system icons. Categories with uploaded custom
// icons (iconType = IconType.UserCustom) must be rendered through ItemIcon
// with icon-type="user-custom" so the uploaded image is shown.
export function isEmojiCategoryIcon(category: TransactionCategory): boolean {
    return category.iconType === IconType.System && isEmojiIconId(category.icon);
}

// Creates a custom primary category together with its sub-categories through
// the batch endpoint so the backend saves the whole tree in one transaction.
// Emoji symbol ids in the draft are encoded as numeric icon ids here because
// the backend stores the icon as int64 (see consts/emojiIconIds.ts).
// Resolves with the created primary category (sub-categories filled in).
export async function createCustomCategoryWithSubCategories(transactionCategoriesStore: TransactionCategoriesStore, categoryType: CategoryType, draft: DraftCustomCategory): Promise<TransactionCategory> {
    const subCategories: TransactionCategoryCreateRequest[] = draft.subCategories.map(draftSubCategory => ({
        name: draftSubCategory.name,
        type: categoryType,
        parentId: '0',
        icon: emojiSymbolToIconId(draftSubCategory.icon),
        iconType: IconType.System,
        color: draft.color,
        comment: '',
        clientSessionId: ''
    }));

    const submitCategory: TransactionCategoryCreateWithSubCategories = {
        name: draft.name,
        type: categoryType,
        icon: emojiSymbolToIconId(draft.icon),
        iconType: IconType.System,
        color: draft.color,
        subCategories: subCategories
    };

    const createdCategories = await transactionCategoriesStore.addCategories({
        categories: [submitCategory]
    });

    const createdPrimaries = createdCategories[categoryType] ?? [];
    const primaryCategory = createdPrimaries.find(category => category.name === draft.name) ?? createdPrimaries[0];

    if (!primaryCategory) {
        throw { message: 'Unable to add category' };
    }

    // addCategories only marks the category list invalid; reload it so that
    // pickers show the new category as soon as `created` is emitted.
    await transactionCategoriesStore.loadAllCategories({ force: false });

    return primaryCategory;
}
