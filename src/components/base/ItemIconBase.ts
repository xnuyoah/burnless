import { computed, watch } from 'vue';

import { useUserCustomIconsStore } from '@/stores/userCustomIcon.ts';

import type { CommonIconItemType } from '@/core/icon.ts';
import type { ColorStyleValue, ColorValue } from '@/core/color.ts';
import { ALL_ACCOUNT_ICONS, DEFAULT_ACCOUNT_ICON, LEGACY_ACCOUNT_ICON_ID_TO_EMOJI_SYMBOL, ALL_CATEGORY_ICONS, DEFAULT_CATEGORY_ICON, LEGACY_CATEGORY_ICON_ID_TO_EMOJI_SYMBOL } from '@/consts/icon.ts';
import { DEFAULT_ICON_COLOR, DEFAULT_ACCOUNT_COLOR, DEFAULT_CATEGORY_COLOR, DEFAULT_COLOR_STYLE_VARIABLE } from '@/consts/color.ts';
import { emojiIconIdToSymbolId, ensureEmojiSprite, isEmojiIconId } from '@/lib/emojiSprite.ts';

import { isNumber } from '@/lib/common.ts';

type IconItemStyleName = string;
type IconItemStyleValue = ColorValue | string | number | undefined;
type MobileIconItemType = 'fixed-f7';

export interface CommonIconProps {
    iconType: CommonIconItemType | MobileIconItemType;
    iconId: string | number;
    color?: ColorValue;
    defaultColor?: ColorStyleValue;
    additionalColorAttr?: string;
    size?: string | number;
}

export function useItemIconBase(props: CommonIconProps) {
    const customIconsStore = useUserCustomIconsStore();

    const customIconUrl = computed<string | undefined>(() => {
        if (props.iconType !== 'user-custom') {
            return undefined;
        }

        return customIconsStore.getUserCustomIconUrl(props.iconId);
    });

    const style = computed<Record<IconItemStyleName, IconItemStyleValue>>(() => {
        let defaultColor: ColorStyleValue = DEFAULT_COLOR_STYLE_VARIABLE;

        if (props.defaultColor) {
            defaultColor = props.defaultColor;
        }

        if (props.iconType === 'account') {
            return getAccountIconStyle(props.color, defaultColor, props.additionalColorAttr);
        } else if (props.iconType === 'category') {
            return getCategoryIconStyle(props.color, defaultColor, props.additionalColorAttr);
        } else {
            return getDefaultIconStyle(props.color, defaultColor, props.additionalColorAttr);
        }
    });

    function getAccountIcon(iconId: string | number): string {
        if (isNumber(iconId)) {
            iconId = iconId.toString();
        }

        const iconInfo = ALL_ACCOUNT_ICONS[iconId];

        if (!iconInfo) {
            return DEFAULT_ACCOUNT_ICON.icon;
        }

        return iconInfo.icon;
    }

    function getCategoryIcon(iconId: string | number): string {
        if (isNumber(iconId)) {
            iconId = iconId.toString();
        }

        const iconInfo = ALL_CATEGORY_ICONS[iconId];

        if (!iconInfo) {
            return DEFAULT_CATEGORY_ICON.icon;
        }

        return iconInfo.icon;
    }

    // Resolves legacy Line Awesome icon ids (stored in existing user data)
    // to Noto Color Emoji symbol ids. Emoji ids pass through unchanged.
    function resolveEmojiSymbolId(iconId: string | number, legacyIconIdToEmojiSymbol: Record<string, string>): string | undefined {
        if (isNumber(iconId)) {
            iconId = iconId.toString();
        }

        if (isEmojiIconId(iconId)) {
            return emojiIconIdToSymbolId(iconId);
        }

        return legacyIconIdToEmojiSymbol[iconId];
    }

    const emojiSymbolId = computed<string>(() => {
        let symbolId: string | undefined = undefined;

        if (props.iconType === 'account') {
            symbolId = resolveEmojiSymbolId(props.iconId, LEGACY_ACCOUNT_ICON_ID_TO_EMOJI_SYMBOL) || 'ne2-xianjin';
        } else if (props.iconType === 'category') {
            symbolId = resolveEmojiSymbolId(props.iconId, LEGACY_CATEGORY_ICON_ID_TO_EMOJI_SYMBOL) || 'ne-other';
        } else if (props.iconType === 'fixed') {
            if (isEmojiIconId(props.iconId)) {
                symbolId = emojiIconIdToSymbolId(props.iconId);
            }
        }

        if (!symbolId) {
            return '';
        }

        return `#${symbolId}`;
    });

    const isEmojiIcon = computed<boolean>(() => {
        return emojiSymbolId.value.length > 0;
    });

    watch(isEmojiIcon, (value) => {
        if (value) {
            ensureEmojiSprite();
        }
    }, { immediate: true });

    function getAccountIconStyle(color?: ColorValue, defaultColor?: ColorStyleValue, additionalColorAttr?: string): Record<IconItemStyleName, IconItemStyleValue> {
        let displayColor: ColorStyleValue | undefined = defaultColor;

        if (color && color !== DEFAULT_ACCOUNT_COLOR) {
            displayColor = `#${color}`;
        }

        const ret: Record<IconItemStyleName, IconItemStyleValue> = {
            color: displayColor
        };

        if (additionalColorAttr) {
            ret[additionalColorAttr] = color;
        }

        if (props.size) {
            ret['--ebk-icon-font-size'] = props.size;
        }

        return ret;
    }

    function getCategoryIconStyle(color?: ColorValue, defaultColor?: ColorStyleValue, additionalColorAttr?: string): Record<IconItemStyleName, IconItemStyleValue> {
        let displayColor: ColorStyleValue | undefined = defaultColor;

        if (color && color !== DEFAULT_CATEGORY_COLOR) {
            displayColor = `#${color}`;
        }

        const ret: Record<IconItemStyleName, IconItemStyleValue> = {
            color: displayColor
        };

        if (additionalColorAttr) {
            ret[additionalColorAttr] = color;
        }

        if (props.size) {
            ret['--ebk-icon-font-size'] = props.size;
        }

        return ret;
    }

    function getDefaultIconStyle(color?: ColorValue, defaultColor?: ColorStyleValue, additionalColorAttr?: string): Record<IconItemStyleName, IconItemStyleValue> {
        let displayColor: ColorStyleValue | undefined = defaultColor;

        if (color && color !== DEFAULT_ICON_COLOR) {
            displayColor = `#${color}`;
        }

        const ret: Record<IconItemStyleName, IconItemStyleValue> = {
            color: displayColor
        };

        if (additionalColorAttr) {
            ret[additionalColorAttr] = color;
        }

        if (props.size) {
            ret['--ebk-icon-font-size'] = props.size;
        }

        return ret;
    }

    watch(() => props.iconType, iconType => {
        if (iconType === 'user-custom') {
            customIconsStore.loadAllCustomIcons({ force: false });
        }
    }, { immediate: true });

    return {
        style,
        customIconUrl,
        isEmojiIcon,
        emojiSymbolId,
        getAccountIcon,
        getCategoryIcon
    }
}
