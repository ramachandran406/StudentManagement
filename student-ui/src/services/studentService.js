
import axios from "axios";

const API_URL = "http://localhost:5000/api/Student";

// Configure axios interceptor for error handling
axios.interceptors.response.use(
    response => response,
    error => {
        console.error("API Error:", {
            status: error.response?.status,
            message: error.response?.data?.message || error.message,
            data: error.response?.data
        });
        return Promise.reject(error);
    }
);

// Get all students
export const getStudents = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 
            `Failed to fetch students: ${error.message}`
        );
    }
};

// Add student
export const addStudent = async (student) => {
    try {
        const response = await axios.post(API_URL, student);
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 
            `Failed to add student: ${error.message}`
        );
    }
};

// Update student
export const updateStudent = async (id, student) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, student);
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 
            `Failed to update student: ${error.message}`
        );
    }
};

// Delete student
export const deleteStudent = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message || 
            `Failed to delete student: ${error.message}`
        );
    }
};
