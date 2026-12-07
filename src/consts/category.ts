import type { PresetCategory, PresetSubCategory } from '@/core/category.ts';
import {
    type DirectionACategory,
    DIRECTION_A_EXPENSE_CATEGORIES,
    DIRECTION_A_INCOME_CATEGORIES,
    DIRECTION_A_TRANSFER_CATEGORIES
} from '@/consts/categoryDirectionA.ts';

// Default (preset) categories use the Direction A two-level taxonomy.
// Each preset name is an i18n key suffix resolved as `category.da_<type>_<key>`
// in locales/helpers.ts `getAllTransactionDefaultCategories`, and each icon id
// is a Noto Color Emoji symbol id resolved by lib/emojiSprite.ts.
function directionACategoriesToPresetCategories(categories: DirectionACategory[], keyPrefix: string): PresetCategory[] {
    const ret: PresetCategory[] = [];

    for (const category of categories) {
        const subCategories: PresetSubCategory[] = [];

        for (const subCategory of category.subCategories) {
            subCategories.push({
                name: keyPrefix + subCategory.key,
                categoryIconId: subCategory.icon,
                color: category.color
            });
        }

        ret.push({
            name: keyPrefix + category.key,
            categoryIconId: category.icon,
            color: category.color,
            subCategories: subCategories
        });
    }

    return ret;
}

export const DEFAULT_EXPENSE_CATEGORIES: PresetCategory[] = directionACategoriesToPresetCategories(DIRECTION_A_EXPENSE_CATEGORIES, 'da_e_');

export const DEFAULT_INCOME_CATEGORIES: PresetCategory[] = directionACategoriesToPresetCategories(DIRECTION_A_INCOME_CATEGORIES, 'da_i_');

export const DEFAULT_TRANSFER_CATEGORIES: PresetCategory[] = directionACategoriesToPresetCategories(DIRECTION_A_TRANSFER_CATEGORIES, 'da_t_');
