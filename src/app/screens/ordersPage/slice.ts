import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { extractOrderList } from '../../../lib/apiResponse';
import { Order } from '../../../types/order';
import { OrdersPageState } from '../../../types/screen';

const initialState: OrdersPageState = {
  pausedOrders: [],
  processOrders: [],
  finishedOrders: [],
};

const ordersPageSlice = createSlice({
  name: 'ordersPage',
  initialState,
  reducers: {
    setPausedOrders: (state, action: PayloadAction<Order[] | unknown>) => {
      state.pausedOrders = extractOrderList(action.payload);
    },
    setProcessOrders: (state, action: PayloadAction<Order[] | unknown>) => {
      state.processOrders = extractOrderList(action.payload);
    },
    setFinishedOrders: (state, action: PayloadAction<Order[] | unknown>) => {
      state.finishedOrders = extractOrderList(action.payload);
    },
  },
});

export const {
  setPausedOrders,
  setProcessOrders,
  setFinishedOrders,
} = ordersPageSlice.actions;

export default ordersPageSlice.reducer;
