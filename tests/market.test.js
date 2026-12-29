import { describe, expect, it } from 'vitest';
import { getDailyShopSelection } from '../src/utils/market.js';
import { SHOP_ITEMS } from '../src/data/shopItems.js';

describe('French collection shop', () => {
    it('keeps two different items for the same date and leaves the catalog intact', () => {
        const originals = structuredClone(SHOP_ITEMS);
        const day = 'Mon Jan 01 2024';
        const stock = getDailyShopSelection(day);
        expect(stock.consumables).toEqual(SHOP_ITEMS.CONSUMABLES);
        expect(stock.cosmetics).toHaveLength(2);
        expect(new Set(stock.cosmetics.map(item => item.id)).size).toBe(2);
        for (const item of stock.cosmetics) expect(SHOP_ITEMS.COSMETICS).toContainEqual(item);
        stock.cosmetics.pop();
        stock.consumables.pop();
        const again = getDailyShopSelection(day);
        expect(again.cosmetics).toHaveLength(2);
        expect(again.consumables).toEqual(originals.CONSUMABLES);
        expect(SHOP_ITEMS).toEqual(originals);
    });

    it('varies the offering across dates while keeping earlier dates reproducible', () => {
        const days = Array.from({ length: 14 }, (_, i) => new Date(2024, 0, i + 1).toDateString());
        const stock = days.map(getDailyShopSelection);
        const pairs = stock.map(({ cosmetics }) => cosmetics.map(item => item.id).sort().join('/'));
        expect(new Set(pairs).size).toBeGreaterThan(1);
        expect(days.slice().reverse().map(getDailyShopSelection)).toEqual(stock.reverse());
    });
});
