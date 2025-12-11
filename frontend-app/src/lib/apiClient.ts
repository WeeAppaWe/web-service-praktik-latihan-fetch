import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// 1. Konfigurasi Dasar
const apiClient: AxiosInstance = axios.create({
    baseURL: 'http://localhost:3001/api', // Mengarah ke Backend Express
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 5000, // Timeout request setelah 5 detik
});

// 2. Request Interceptor (Middleware sebelum request dikirim)
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Contoh: Logging request untuk debugging
        console.log(`[API REQ] ${config.method?.toUpperCase()} -> ${config.url}`);
        
        // Contoh: Inject Token (jika ada autentikasi nanti)
        // const token = localStorage.getItem('token');
        // if (token) config.headers.Authorization = `Bearer ${token}`;
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. Response Interceptor (Middleware setelah respon diterima)
apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        // Kita bisa langsung mengembalikan data inti (response.data)
        // atau melakukan logging response sukses
        console.log(`[API RES] Status: ${response.status}`);
        return response;
    },
    (error) => {
        // Global Error Handling
        if (error.response) {
            // Server merespon dengan status code di luar 2xx
            console.error('[API Error]', error.response.data);
            if (error.response.status === 401) {
                // Contoh: Redirect ke login jika unauthorized
                console.warn('Sesi habis, silakan login kembali.');
            }
        } else if (error.request) {
            // Request dikirim tapi tidak ada respon (Network Error / Server Mati)
            console.error('[Network Error] Tidak dapat terhubung ke server.');
        } else {
            console.error('[Axios Error]', error.message);
        }
        return Promise.reject(error);
    }
);

export default apiClient;
