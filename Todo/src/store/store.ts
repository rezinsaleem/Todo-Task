import { configureStore, type Middleware } from '@reduxjs/toolkit';
import { rootReducer } from './reducers';
import { rtkApi } from '../services/api-service/rtkApi';

// 🔹 Custom logger middleware (optional)
const customLogger: Middleware = () => (next) => (action) => {
  // Uncomment if you want to debug
  // console.log('%c Dispatching:', 'color: #4CAF50;', action);
  const result = next(action);
  // console.log('%c Updated State:', 'color: #2196F3;', storeAPI.getState());
  return result;
};

export const store = configureStore({
  reducer: {
    ...rootReducer, 
    [rtkApi.reducerPath]: rtkApi.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: true,
    })
      .concat(customLogger)
      .concat(rtkApi.middleware)
});

// 🔹 Types for hooks and dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
