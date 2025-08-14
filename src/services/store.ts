import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { testApi } from "./testApi";
import { testApi1 } from "./testApi1";

export const store = configureStore({
  reducer: {
    [testApi.reducerPath]: testApi.reducer,
    [testApi1.reducerPath]: testApi1.reducer,
  },
  middleware: (getDefault) => getDefault()
                             .concat(testApi.middleware)
                             .concat(testApi1.middleware),
  // devTools: true,
  devTools: {trace:true, traceLimit:25},
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
setupListeners(store.dispatch);



