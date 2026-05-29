import { configureStore } from '@reduxjs/toolkit';
import reduxLogger from 'redux-logger';
import HomePageReducer from './app/screens/homePage/slice';
import ProductsPageReducer from './app/screens/productsPage/slice';
import OrdersPageReducer from './app/screens/ordersPage/slice';
import MyPageReducer from './app/screens/myPage/slice';
import { Member } from './types/member';

const storedMember = localStorage.getItem('memberData');
let authMember: Member | null = null;
if (storedMember) {
  try {
    authMember = JSON.parse(storedMember) as Member;
  } catch {
    authMember = null;
  }
}

export const store = configureStore({
  middleware: (getDefaultMiddleware) =>
    // @ts-ignore
    getDefaultMiddleware().concat(reduxLogger),
  reducer: {
    homePage: HomePageReducer,
    productsPage: ProductsPageReducer,
    ordersPage: OrdersPageReducer,
    myPage: MyPageReducer,
  },
  preloadedState: {
    myPage: { authMember },
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
