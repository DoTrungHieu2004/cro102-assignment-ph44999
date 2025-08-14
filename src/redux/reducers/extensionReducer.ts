import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { Extension } from "../../variable-types/extension";

interface ExtensionState {
    extensionList: Extension[],
    selectedExtension: Extension | null
}

const initialState: ExtensionState = {
    extensionList: [],
    selectedExtension: null
};

const extensionSlice = createSlice({
    name: 'extension',
    initialState,
    reducers: {
        renderList(state, action) {
            state.extensionList = action.payload;
        },
        viewExtension(state, action: PayloadAction<Extension>) {
            state.selectedExtension = action.payload;
        },
        clearCurrentExtension(state) {
            state.selectedExtension = null;
        },
        addExtension(state, action: PayloadAction<Extension>) {
            state.extensionList.push(action.payload);
        },
        editExtension(state, action: PayloadAction<Extension>) {
            const { id, extension } = action.payload;
            state.extensionList.forEach((objE, index) => {
                if (objE.id === id) {
                    state.extensionList[index] = [...objE, ...extension];
                }
            });
        }
    }
});

export const { renderList, viewExtension, clearCurrentExtension, addExtension, editExtension } = extensionSlice.actions;
export default extensionSlice.reducer;