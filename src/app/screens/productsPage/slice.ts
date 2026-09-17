import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { extractProductList } from '../../../lib/productList';
import { Product } from '../../../types/product';
import { ProductsPageState } from '../../../types/screen';

const initialState: ProductsPageState = {
  coffeeShop: null,
  chosenProduct: null,
  products: [],
};

const productsPageSlice = createSlice({
  name: 'productsPage',
  initialState,
  reducers: {
    setCoffeeShop: (state, action) => {
      state.coffeeShop = action.payload;
    },
    setChosenProduct: (state, action: PayloadAction<Product | null>) => {
      state.chosenProduct = action.payload;
    },
    setProducts: (state, action: PayloadAction<unknown>) => {
      state.products = extractProductList(action.payload);
    },
  },
});

export const { setCoffeeShop, setChosenProduct, setProducts } =
  productsPageSlice.actions;

export default productsPageSlice.reducer;
