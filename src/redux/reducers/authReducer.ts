import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
    id: string;
    username: string;
    email: string;
    avatar: string;
};

interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    isLoading: boolean;
};

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    isLoading: true
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess(state, action: PayloadAction<User>) {
            state.isAuthenticated = true;
            state.user = action.payload;
        },
        logout(state) {
            state.isAuthenticated = false;
            state.user = null;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload;
        },
        setInitialAuth(state, action: PayloadAction<User | null>) {
            state.isLoading = false;
            if (action.payload) {
                state.isAuthenticated = true;
                state.user = action.payload;
            } else {
                state.isAuthenticated = false;
                state.user = null;
            }
        }
    }
});

export const { loginSuccess, logout, setLoading, setInitialAuth } = authSlice.actions;
export default authSlice.reducer;