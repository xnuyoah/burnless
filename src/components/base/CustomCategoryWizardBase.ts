import { ref, computed } from 'vue';
import type { Ref, ComputedRef } from 'vue';

import {
    EMOJI_GROUPS,
    EMOJI_ENTRIES,
    EMOJI_COLORS,
    getEmojiKeywords
} from '@/consts/emojiLibrary.ts';

export const CUSTOM_CATEGORY_MAX_SUB_CATEGORIES = 8;
export const CUSTOM_CATEGORY_DEFAULT_COLOR = EMOJI_COLORS[3] ?? '#58cc02';
export const CUSTOM_CATEGORY_DEFAULT_ICON = 'jiaoyu';
export const CUSTOM_CATEGORY_DEFAULT_SUB_ICON = 'qita2';

export interface CustomCategoryWizardSubCategory {
    name: string;
    icon: string;
}

export interface CustomCategoryWizardState {
    step: Ref<1 | 2>;
    name: Ref<string>;
    color: Ref<string>;
    icon: Ref<string>;
    subCategories: Ref<CustomCategoryWizardSubCategory[]>;
    searchContent: Ref<string>;
    activeGroupKey: Ref<string>;
    emojiPickerTarget: Ref<'primary' | number>;
    pickingSubIcon: Ref<boolean>;
    allEmojiGroups: typeof EMOJI_GROUPS;
    allColors: typeof EMOJI_COLORS;
    filteredEmojiIds: ComputedRef<string[]>;
    // primary category editing
    selectColor: (color: string) => void;
    selectIcon: (icon: string) => void;
    // emoji picker visibility & behavior
    visibleEmojiIds: ComputedRef<string[]>;
    isEmojiSelected: (emojiId: string) => boolean;
    selectEmoji: (emojiId: string) => void;
    // sub-category editing (step 2)
    addSubCategory: () => void;
    removeSubCategory: (index: number) => void;
    openSubCategoryIconPicker: (index: number) => void;
    backFromSubIconPicker: () => void;
    // step navigation
    goToStep2: () => void;
    backToStep1: () => void;
    // validation
    isStep1Valid: ComputedRef<boolean>;
    isStep2Valid: ComputedRef<boolean>;
    finalSubCategories: ComputedRef<CustomCategoryWizardSubCategory[]>;
    reset: () => void;
}

// Shared state machine for the Direction A custom category wizard.
// Icons are Noto Color Emoji ids without the `n3-` prefix.
export function useCustomCategoryWizard(): CustomCategoryWizardState {
    const step = ref<1 | 2>(1);
    const name = ref<string>('');
    const color = ref<string>(CUSTOM_CATEGORY_DEFAULT_COLOR);
    const icon = ref<string>(CUSTOM_CATEGORY_DEFAULT_ICON);
    const subCategories = ref<CustomCategoryWizardSubCategory[]>([{ name: '', icon: CUSTOM_CATEGORY_DEFAULT_SUB_ICON }]);
    const searchContent = ref<string>('');
    const activeGroupKey = ref<string>(EMOJI_GROUPS[0]?.key ?? '');
    const emojiPickerTarget = ref<'primary' | number>('primary');
    // whether the emoji picker is currently editing a sub-category icon
    const pickingSubIcon = ref<boolean>(false);

    const allEmojiIds: string[] = EMOJI_ENTRIES.map(entry => entry.id);

    const filteredEmojiIds = computed<string[]>(() => {
        const query = searchContent.value.trim().toLowerCase();

        if (!query) {
            const group = EMOJI_GROUPS.find(group => group.key === activeGroupKey.value);
            return group ? group.icons.slice() : allEmojiIds.slice();
        }

        const exactMatches: string[] = [];
        const partialMatches: string[] = [];

        for (const emojiId of allEmojiIds) {
            const keywords = getEmojiKeywords(emojiId);
            const keywordList = keywords ? keywords.split(' ') : [];
            const normalizedId = emojiId.toLowerCase();

            if (keywordList.includes(query) || normalizedId === query) {
                exactMatches.push(emojiId);
            } else if (keywords.indexOf(query) >= 0 || normalizedId.indexOf(query) >= 0) {
                partialMatches.push(emojiId);
            }
        }

        return exactMatches.concat(partialMatches);
    });

    const visibleEmojiIds = computed<string[]>(() => filteredEmojiIds.value);

    function selectColor(newColor: string): void {
        color.value = newColor;
    }

    function selectIcon(newIcon: string): void {
        icon.value = newIcon;
    }

    function isEmojiSelected(emojiId: string): boolean {
        if (pickingSubIcon.value && typeof emojiPickerTarget.value === 'number') {
            const subCategory = subCategories.value[emojiPickerTarget.value];
            return subCategory ? subCategory.icon === emojiId : false;
        }

        return icon.value === emojiId;
    }

    function selectEmoji(emojiId: string): void {
        if (pickingSubIcon.value && typeof emojiPickerTarget.value === 'number') {
            const subCategory = subCategories.value[emojiPickerTarget.value];

            if (subCategory) {
                subCategory.icon = emojiId;
            }
        } else {
            icon.value = emojiId;
        }
    }

    function addSubCategory(): void {
        if (subCategories.value.length >= CUSTOM_CATEGORY_MAX_SUB_CATEGORIES) {
            return;
        }

        subCategories.value.push({ name: '', icon: CUSTOM_CATEGORY_DEFAULT_SUB_ICON });
    }

    function removeSubCategory(index: number): void {
        if (subCategories.value.length <= 1) {
            return;
        }

        subCategories.value.splice(index, 1);
    }

    // In the prototype, tapping a sub-category icon jumps back to the step-1
    // pane in "pick icon for this sub-category" mode.
    function openSubCategoryIconPicker(index: number): void {
        emojiPickerTarget.value = index;
        pickingSubIcon.value = true;
        step.value = 1;
    }

    function backFromSubIconPicker(): void {
        pickingSubIcon.value = false;
        emojiPickerTarget.value = 'primary';
        step.value = 2;
    }

    function goToStep2(): void {
        pickingSubIcon.value = false;
        emojiPickerTarget.value = 'primary';
        step.value = 2;
    }

    function backToStep1(): void {
        pickingSubIcon.value = false;
        emojiPickerTarget.value = 'primary';
        step.value = 1;
    }

    const isStep1Valid = computed<boolean>(() => !!name.value.trim());

    const finalSubCategories = computed<CustomCategoryWizardSubCategory[]>(() => {
        const ret: CustomCategoryWizardSubCategory[] = [];

        subCategories.value.forEach((subCategory, index) => {
            const subName = subCategory.name.trim();

            ret.push({
                name: subName ? subName : `${index + 1}`,
                icon: subCategory.icon
            });
        });

        return ret;
    });

    const isStep2Valid = computed<boolean>(() => isStep1Valid.value && finalSubCategories.value.length >= 1);

    function reset(): void {
        step.value = 1;
        name.value = '';
        color.value = CUSTOM_CATEGORY_DEFAULT_COLOR;
        icon.value = CUSTOM_CATEGORY_DEFAULT_ICON;
        subCategories.value = [{ name: '', icon: CUSTOM_CATEGORY_DEFAULT_SUB_ICON }];
        searchContent.value = '';
        activeGroupKey.value = EMOJI_GROUPS[0]?.key ?? '';
        emojiPickerTarget.value = 'primary';
        pickingSubIcon.value = false;
    }

    return {
        step,
        name,
        color,
        icon,
        subCategories,
        searchContent,
        activeGroupKey,
        emojiPickerTarget,
        pickingSubIcon,
        allEmojiGroups: EMOJI_GROUPS,
        allColors: EMOJI_COLORS,
        filteredEmojiIds,
        selectColor,
        selectIcon,
        visibleEmojiIds,
        isEmojiSelected,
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
    };
}
