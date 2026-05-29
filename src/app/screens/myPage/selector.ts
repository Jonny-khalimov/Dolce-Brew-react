import { createSelector } from '@reduxjs/toolkit';
import { AppRootState } from '../../../types/screen';

const selectMyPage = (state: AppRootState) => state.myPage;

export const retrieveAuthMember = createSelector(
  selectMyPage,
  (myPage) => myPage.authMember,
);
