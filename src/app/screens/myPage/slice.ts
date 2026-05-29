import { createSlice } from '@reduxjs/toolkit';
import { MyPageState } from '../../../types/screen';

const initialState: MyPageState = {
  authMember: null,
};

const myPageSlice = createSlice({
  name: 'myPage',
  initialState,
  reducers: {
    setAuthMember: (state, action) => {
      state.authMember = action.payload;
    },
  },
});

export const { setAuthMember } = myPageSlice.actions;

export default myPageSlice.reducer;
