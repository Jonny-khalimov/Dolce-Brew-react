import api from '../lib/api';
import { extractProductList } from '../lib/productList';
import { Product, ProductInquiry } from '../types/product';

class ProductService {
  public async getProducts(input: ProductInquiry): Promise<Product[]> {
    try {
      let url = `/product/all?order=${input.order}&page=${input.page}&limit=${input.limit}`;
      if (input.productCollection) {
        url += `&productCollection=${input.productCollection}`;
      }
      if (input.search) url += `&search=${input.search}`;

      const result = await api.get<Product[]>(url);
      console.log('getProducts:', result);

      return extractProductList(result.data);
    } catch (err) {
      console.log('Error, getProducts:', err);
      throw err;
    }
  }

  public async getProduct(productId: string): Promise<Product> {
    try {
      const result = await api.get(`/product/${productId}`);
      console.log('getProduct:', result);

      return result.data;
    } catch (err) {
      console.log('Error, getProduct:', err);
      throw err;
    }
  }
}

export default ProductService;
