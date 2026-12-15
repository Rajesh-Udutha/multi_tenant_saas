import api from './axios.js';
export async function register(data) {
    const response = await api.post('/register', data);
    return response.data;
}


export async function login_service(data){
    const response = await api.post('/login', data);
    return response.data
}


export async function forgot_password(data){
    const response = await api.post('/forgot_password', data);
    return response.data
}


export async function reset_password(data){
    const response = await api.post('/reset-password', data);
    return response.data
}

