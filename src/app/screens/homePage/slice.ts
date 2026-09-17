import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { extractMemberList, extractProductList } from '../../../lib/apiResponse';
import { Member } from '../../../types/member';
import { HomePageState } from '../../../types/screen';

const initialState: HomePageState = {
  popularDishes: [],
  newDishes: [],
  topUsers: [],
};

const homePageSlice = createSlice({
  name: 'homePage',
  initialState,
  reducers: {
    setPopularDishes: (state, action: PayloadAction<unknown>) => {
      state.popularDishes = extractProductList(action.payload);
    },
    setNewDishes: (state, action: PayloadAction<unknown>) => {
      state.newDishes = extractProductList(action.payload);
    },
    setTopUsers: (state, action: PayloadAction<Member[] | unknown>) => {
      state.topUsers = extractMemberList(action.payload);
    },
  },
});

export const { setPopularDishes, setNewDishes, setTopUsers } =
  homePageSlice.actions;

export default homePageSlice.reducer;
