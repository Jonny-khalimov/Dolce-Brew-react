import type { Product } from '../types/product';
import type { Order } from '../types/order';
import type { Member } from '../types/member';

export class ApiResponseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiResponseError';
  }
}

const PRODUCT_LIST_KEYS = [
  'data',
  'products',
  'memberProducts',
  'list',
] as const;

const ORDER_LIST_KEYS = ['data', 'orders', 'list'] as const;

const MEMBER_LIST_KEYS = ['data', 'members', 'list'] as const;

function describePayload(payload: unknown): string {
  if (payload === null) return 'null';
  if (Array.isArray(payload)) return `array(length=${payload.length})`;
  if (typeof payload === 'string') {
    const preview = payload.trimStart().slice(0, 40);
    return preview.startsWith('<!') ? 'HTML document' : `string("${preview}…")`;
  }
  if (typeof payload === 'object') {
    const keys = Object.keys(payload as Record<string, unknown>).slice(0, 5);
    return `object(keys=${keys.join(', ') || 'none'})`;
  }
  return typeof payload;
}

function extractArrayFromPayload<T>(
  payload: unknown,
  nestedKeys: readonly string[],
  resourceName: string,
): T[] {
  if (Array.isArray(payload)) {
    return payload as T[];
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    for (const key of nestedKeys) {
      const value = record[key];
      if (Array.isArray(value)) {
        return value as T[];
      }
    }
  }

  throw new ApiResponseError(
    `Expected ${resourceName} array, received ${describePayload(payload)}`,
  );
}

/** Production `/product/all` returns a bare JSON array (axios `response.data`). */
export type ProductListApiResponse =
  | Product[]
  | {
      data?: Product[];
      products?: Product[];
      memberProducts?: Product[];
      list?: Product[];
    };

export function extractProductList(payload: unknown): Product[] {
  return extractArrayFromPayload<Product>(
    payload,
    PRODUCT_LIST_KEYS,
    'product list',
  );
}

export function extractOrderList(payload: unknown): Order[] {
  return extractArrayFromPayload<Order>(
    payload,
    ORDER_LIST_KEYS,
    'order list',
  );
}

export function extractMemberList(payload: unknown): Member[] {
  return extractArrayFromPayload<Member>(
    payload,
    MEMBER_LIST_KEYS,
    'member list',
  );
}

export function isApiErrorPayload(
  payload: unknown,
): payload is { code: number; message: string } {
  if (payload === null || typeof payload !== 'object') {
    return false;
  }

  const record = payload as Record<string, unknown>;
  return (
    typeof record.code === 'number' &&
    typeof record.message === 'string'
  );
}
