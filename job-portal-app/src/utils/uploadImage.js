import { API_PATHS } from './apiPaths';
import axiosInstance from './axiosInstance';

const uploadImage = async (imageFile) => {
    const fromData = new FormData();
    // Append image file to form data
    FormData.append('image', imageFile);

    try {
        const response = await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formData, {
            headers: {
                'Content-Type': 'multipart/from-data', // Set header from file upload
            },
        });
        return response.data; // Return response data
    } catch (error) {
        console.error('Error uploading the image:', error);
        throw error; // Rethrow error from handling
    }
};

export default uploadImage;
