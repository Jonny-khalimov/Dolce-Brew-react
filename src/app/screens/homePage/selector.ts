import { createSelector } from '@reduxjs/toolkit';
import { AppRootState } from '../../../types/screen';

const selectHomePage = (state: AppRootState) => state.homePage;

export const retrievePopularDishes = createSelector(
  selectHomePage,
  (homePage) =>
    Array.isArray(homePage.popularDishes) ? homePage.popularDishes : [],
);

export const retrieveNewDishes = createSelector(
  selectHomePage,
  (homePage) => (Array.isArray(homePage.newDishes) ? homePage.newDishes : []),
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (homePage) => homePage.topUsers,
);
