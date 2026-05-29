import { serverApi } from '../config';
import type { Product as UiProduct } from '../data/products';
import type { Order as UiOrder, OrderStatus as UiOrderStatus } from '../data/orders';
import type { User as UiUser } from '../data/users';
import { OrderStatus } from '../enums/order.enum';
import { Product as BackendProduct } from '../types/product';
import { Order as BackendOrder } from '../types/order';
import { Member } from '../types/member';

const defaultAvatar =
  'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80';

function getProductPrice(product: BackendProduct): number {
  return product.productSizes?.[0]?.price ?? 0;
}

export function getImageUrl(path?: string): string {
  const defaultAvatar =
    'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80';
  if (!path) return defaultAvatar;
  if (path.startsWith('http')) return path;
  const normalized = path.replace(/\\/g, '/').replace(/^\//, '');
  return `${serverApi}/${normalized}`;
}

export function mapBackendProduct(product: BackendProduct): UiProduct {
  const images = (product.productImages ?? [])
    .filter(Boolean)
    .map((path) => getImageUrl(path));
  const primaryImage = images[0] ?? getImageUrl();

  return {
    id: String(product._id),
    name: product.productName,
    description: product.productDesc ?? '',
    price: getProductPrice(product),
    category: product.productCollection,
    image: primaryImage,
    images: images.length > 0 ? images : [primaryImage],
  };
}

export function mapBackendMember(member: Member): UiUser {
  return {
    id: String(member._id),
    name: member.memberNick,
    role: member.memberType,
    location: member.memberAddress ?? '',
    avatar: getImageUrl(member.memberImage),
    bio: member.memberDesc ?? '',
  };
}

const orderStatusMap: Record<OrderStatus, UiOrderStatus> = {
  [OrderStatus.PAUSE]: 'paused',
  [OrderStatus.PROCESS]: 'process',
  [OrderStatus.FINISH]: 'finished',
  [OrderStatus.DELETE]: 'finished',
};

export function mapBackendOrder(
  order: BackendOrder,
  member: Member | null,
): UiOrder {
  const lines = order.orderItems.map((item, index) => {
    const backendProduct =
      order.productData.find((p) => String(p._id) === String(item.productId)) ??
      order.productData[index];

    return {
      quantity: item.itemQuantity,
      product: backendProduct
        ? mapBackendProduct(backendProduct)
        : {
            id: String(item.productId),
            name: 'Product',
            description: '',
            price: item.itemPrice,
            category: '',
            image: defaultAvatar,
          },
    };
  });

  return {
    id: String(order._id),
    status: orderStatusMap[order.orderStatus] ?? 'paused',
    customerName: member?.memberNick ?? 'Guest',
    customerAvatar: getImageUrl(member?.memberImage),
    customerLocation: member?.memberAddress ?? '',
    addressLine: member?.memberAddress ?? '',
    detailAddress: member?.memberDesc ?? '',
    lines,
    deliveryCost: order.orderDelivery,
  };
}
