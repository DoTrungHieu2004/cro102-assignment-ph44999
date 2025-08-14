import axios from "axios";

import { addExtension, editExtension, renderList } from "../reducers/extensionReducer";

const EXTENSION_API_URL = 'http://10.0.2.2:3000/extensions';

export const renderListAction = () => async (dispatch: any) => {
    try {
        const response = await axios.get(EXTENSION_API_URL);
        dispatch(renderList(response.data));
    } catch (error) {
        console.error('Lỗi tải dữ liệu:', error);
    }
};

export const addExtensionAction = (extension) => async (dispatch: any) => {
    try {
        const response = await axios.post(EXTENSION_API_URL, extension);
        dispatch(addExtension(response.data));
    } catch (error) {
        console.error('Lỗi tạo extension:', error);
    }
};

export const editExtensionAction = (id, extension) => async (dispatch: any) => {
    try {
        await axios.put(`${EXTENSION_API_URL}/${id}`, extension);
        dispatch(editExtension(id, extension));
    } catch (error) {
        console.error('Lỗi sửa extension:', error);
    }
};