
import formSlice from "../slices/form-slice";
import todoSlice from "../slices/todo-slice";

export const rootReducer = {
  form: formSlice,
  todo: todoSlice,
};
