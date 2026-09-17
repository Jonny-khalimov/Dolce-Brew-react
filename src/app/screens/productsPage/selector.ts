import { createSelector } from '@reduxjs/toolkit';
import { AppRootState } from '../../../types/screen';

const selectProductsPage = (state: AppRootState) => state.productsPage;

export const retrieveCoffeeShop = createSelector(
  selectProductsPage,
  (productsPage) => productsPage.coffeeShop,
);

export const retrieveChosenProduct = createSelector(
  selectProductsPage,
  (productsPage) => productsPage.chosenProduct,
);

export const retrieveProducts = createSelector(
  selectProductsPage,
  (productsPage) =>
    Array.isArray(productsPage.products) ? productsPage.products : [],
);
