import { configureStore } from "@reduxjs/toolkit";

import authReducer from '../reducers/authReducer';
import extensionReducer from '../reducers/extensionReducer';

const store = configureStore({
    reducer: {
        auth: authReducer,
        extension: extensionReducer
    }
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;