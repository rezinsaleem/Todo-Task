import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
  FormSliceInterface,
  FormStateType,
} from '../../types';

const initialState: FormSliceInterface = {
  openedForm: '',
  formState: 'Add',
  isFormLoading: false,
  onEditState: false,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setOpenedForm(state, action: PayloadAction<string>) {
      state.openedForm = action.payload;
    },
    setFormState: (state, action: PayloadAction<FormStateType>) => {
      state.formState = action.payload;
    },
    setIsFormLoading: (state, action: PayloadAction<boolean>) => {
      state.isFormLoading = action.payload;
    },
    setEditState: (state, action: PayloadAction<boolean>) => {
      state.onEditState = action.payload;
    },
  },
});

export const {
  setOpenedForm,
  setFormState,
  setIsFormLoading,
  setEditState,
} = formSlice.actions;

export default formSlice.reducer;
