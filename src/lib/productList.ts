import type { Product } from '../types/product';

/** Production `/product/all` returns a bare JSON array (axios `response.data`). */
export type ProductListApiResponse =
  | Product[]
  | {
      data?: Product[];
      products?: Product[];
      memberProducts?: Product[];
      list?: Product[];
    };

const NESTED_LIST_KEYS = [
  'data',
  'products',
  'memberProducts',
  'list',
] as const;

export function extractProductList(payload: unknown): Product[] {
  if (Array.isArray(payload)) {
    return payload as Product[];
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    for (const key of NESTED_LIST_KEYS) {
      const value = record[key];
      if (Array.isArray(value)) {
        return value as Product[];
      }
    }
  }

  return [];
}
