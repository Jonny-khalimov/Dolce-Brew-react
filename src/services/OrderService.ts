import api from '../lib/api';
import { extractOrderList } from '../lib/apiResponse';
import { Order, OrderItemInput, OrderInquiry, OrderUpdateInput } from '../types/order';
import { CartItem } from '../types/search';

class OrderService {
  public async createOrder(input: CartItem[]): Promise<Order> {
    try {
      const orderItems: OrderItemInput[] = input.map((cartItem: CartItem) => ({
        itemQuantity: cartItem.quantity,
        itemPrice: cartItem.price,
        productId: cartItem._id,
      }));

      const result = await api.post('/order/create', orderItems);
      console.log('createOrder:', result);

      return result.data;
    } catch (err) {
      console.log('Error, createOrder:', err);
      throw err;
    }
  }

  public async getMyOrders(input: OrderInquiry): Promise<Order[]> {
    try {
      const query = `?page=${input.page}&limit=${input.limit}&orderStatus=${input.orderStatus}`;
      const result = await api.get(`/order/all${query}`);
      console.log('getMyOrders:', result);

      return extractOrderList(result.data);
    } catch (err) {
      console.log('Error, getMyOrders:', err);
      throw err;
    }
  }

  public async updateOrder(input: OrderUpdateInput): Promise<Order> {
    try {
      const result = await api.post('/order/update', input);
      console.log('updateOrder:', result);

      return result.data;
    } catch (err) {
      console.log('Error, updateOrder:', err);
      throw err;
    }
  }
}

export default OrderService;
