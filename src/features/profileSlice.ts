import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ProfileState {
  username: string;
  email: string;
  profilePicture: string;
}

const initialState: ProfileState = {
  username: '',
  email: '',
  profilePicture: '',
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<ProfileState>) => {
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.profilePicture = action.payload.profilePicture;
    },
    clearProfile: (state) => {
      state.username = '';
      state.email = '';
      state.profilePicture = '';
    },
  },
});

export const { setProfile, clearProfile } = profileSlice.actions;

export default profileSlice.reducer;