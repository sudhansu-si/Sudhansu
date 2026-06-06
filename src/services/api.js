import axios from "axios";

const api = axios.create({
    baseURL: "https://localhost:7063/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Add request interceptor for debugging
api.interceptors.request.use(
    (config) => {
        console.log("API Request:", config.method.toUpperCase(), config.url, config.data);
        return config;
    },
    (error) => {
        console.error("Request Error:", error);
        return Promise.reject(error);
    }
);

// Add response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        console.log("API Response:", response.status, response.data);
        return response;
    },
    (error) => {
        console.error("Response Error:", {
            status: error.response?.status,
            data: error.response?.data,
            message: error.message
        });
        return Promise.reject(error);
    }
);

export default api;
