import { type TypeAndName, type TypeAndDisplayName, itemAndIndex } from './base.ts';

import { resolveSystemAccountIconId } from '@/consts/icon.ts';

export class AccountType implements TypeAndName {
    private static readonly allInstances: AccountType[] = [];

    public static readonly SingleAccount = new AccountType(1, 'Single Account');
    public static readonly MultiSubAccounts = new AccountType(2, 'Multiple Sub-accounts');

    public readonly type: number;
    public readonly name: string;

    private constructor(type: number, name: string) {
        this.type = type;
        this.name = name;

        AccountType.allInstances.push(this);
    }

    public static values(): AccountType[] {
        return AccountType.allInstances;
    }
}

export class AccountCategory implements TypeAndName {
    private static readonly allInstances: AccountCategory[] = [];
    private static readonly allInstancesByType: Record<number, AccountCategory> = {};

    // The default icons are Noto Color Emoji icons persisted as numeric ids,
    // see consts/emojiIconIds.ts (e.g. '1000000190' is ne2-xianjin 💵).
    public static readonly Cash = new AccountCategory(1, 1, 'Cash', true, false, '1000000190');
    public static readonly CheckingAccount = new AccountCategory(2, 2, 'Checking Account', true, false, '1000000195');
    public static readonly SavingsAccount = new AccountCategory(8, 3, 'Savings Account', true, false, '1000000121');
    public static readonly CreditCard = new AccountCategory(3, 4, 'Credit Card', false, true, '1000000195');
    public static readonly VirtualAccount = new AccountCategory(4, 5, 'Virtual Account', true, false, '1000000079');
    public static readonly DebtAccount = new AccountCategory(5, 6, 'Debt Account', false, true, '1000000082');
    public static readonly Receivables = new AccountCategory(6, 7, 'Receivables', true, false, '1000000087');
    public static readonly CertificateOfDeposit = new AccountCategory(9, 8, 'Certificate of Deposit', true, false, '1000000032');
    public static readonly InvestmentAccount = new AccountCategory(7, 9, 'Investment Account', true, false, '1000000163');

    public static readonly Default = AccountCategory.Cash;

    // Legacy default account icon ids (Line Awesome era) per account category
    // type. Used to detect whether a stored icon is still the category default
    // after the switch to Noto Emoji icons.
    public static readonly LegacyDefaultAccountIconIds: Record<number, string> = {
        [AccountCategory.Cash.type]: '1',
        [AccountCategory.CheckingAccount.type]: '100',
        [AccountCategory.SavingsAccount.type]: '100',
        [AccountCategory.CreditCard.type]: '100',
        [AccountCategory.VirtualAccount.type]: '500',
        [AccountCategory.DebtAccount.type]: '600',
        [AccountCategory.Receivables.type]: '700',
        [AccountCategory.CertificateOfDeposit.type]: '110',
        [AccountCategory.InvestmentAccount.type]: '800'
    };

    // Returns true when the icon id is the category's current default icon or
    // its legacy default icon (raw or normalized to the emoji numeric id).
    public static isDefaultAccountIcon(category: AccountCategory, iconId: string): boolean {
        if (iconId === category.defaultAccountIconId) {
            return true;
        }

        const legacyIconId = AccountCategory.LegacyDefaultAccountIconIds[category.type];

        if (legacyIconId && (iconId === legacyIconId || iconId === resolveSystemAccountIconId(legacyIconId))) {
            return true;
        }

        return false;
    }

    public readonly type: number;
    public readonly defaultDisplayOrder: number;
    public readonly name: string;
    public readonly isAsset: boolean;
    public readonly isLiability: boolean
    public readonly defaultAccountIconId: string;

    private constructor(type: number, defaultDisplayOrder: number, name: string, isAsset: boolean, isLiability: boolean, defaultAccountIconId: string) {
        this.type = type;
        this.defaultDisplayOrder = defaultDisplayOrder;
        this.name = name;
        this.isAsset = isAsset;
        this.isLiability = isLiability;
        this.defaultAccountIconId = defaultAccountIconId;

        AccountCategory.allInstances.push(this);
        AccountCategory.allInstancesByType[type] = this;
    }

    public static values(customAccountCategoryOrder?: string): AccountCategory[] {
        if (!customAccountCategoryOrder) {
            return [...AccountCategory.allInstances];
        }

        const typeOrders: string[] = customAccountCategoryOrder.split(',');
        const orderedCategories: AccountCategory[] = [];
        const addedTypes: Record<string, boolean> = {};

        for (const type of typeOrders) {
            const category = AccountCategory.valueOf(parseInt(type.trim()));

            if (category) {
                orderedCategories.push(category);
                addedTypes[type] = true;
            }
        }

        for (const category of AccountCategory.allInstances) {
            if (!addedTypes[category.type]) {
                orderedCategories.push(category);
            }
        }

        return orderedCategories;
    }

    public static allDisplayOrders(customAccountCategoryOrder: string): Record<number, number> {
        const displayOrders: Record<number, number> = {};

        for (const [category, index] of itemAndIndex(AccountCategory.values(customAccountCategoryOrder))) {
            displayOrders[category.type] = index + 1;
        }

        return displayOrders;
    }

    public static valueOf(type: number): AccountCategory | undefined {
        return AccountCategory.allInstancesByType[type];
    }
}

export class CreditCardAmountDisplayType implements TypeAndName {
    private static readonly allInstances: CreditCardAmountDisplayType[] = [];

    public static readonly OutstandingBalance = new CreditCardAmountDisplayType(0, 'Outstanding Balance');
    public static readonly AvailableCredit = new CreditCardAmountDisplayType(1, 'Available Credit');

    public static readonly Default = CreditCardAmountDisplayType.OutstandingBalance;

    public readonly type: number;
    public readonly name: string;

    private constructor(type: number, name: string) {
        this.type = type;
        this.name = name;
        CreditCardAmountDisplayType.allInstances.push(this);
    }

    public static values(): CreditCardAmountDisplayType[] {
        return CreditCardAmountDisplayType.allInstances;
    }
}

export interface LocalizedAccountCategory extends TypeAndDisplayName {
    readonly type: number;
    readonly displayName: string;
    readonly defaultAccountIconId: string;
}
