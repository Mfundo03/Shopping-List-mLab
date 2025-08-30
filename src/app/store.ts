import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/authSlice';
import profileReducer from '../features/profileSlice';
import shoppingListReducer from '../features/shoppingListSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    shoppingList: shoppingListReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;