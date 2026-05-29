import {
  ProductCategory,
  ProductCollection,
  ProductSize,
  ProductStatus,
  ProductTemperature,
  ProductVolume,
} from '../enums/product.enum';

export interface ProductSizeUnit {
  size: ProductSize;
  temperature: ProductTemperature;
  price: number;
  leftCount?: number;
}

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productCategory: ProductCategory;
  productName: string;
  productSizes: ProductSizeUnit[];
  productVolume: ProductVolume;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCollection?: ProductCollection;
  search?: string;
}
