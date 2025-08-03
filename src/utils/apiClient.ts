import Cookies from 'js-cookie';
const BASE_URL = 'https://be-educonnect.naraspace.my.id/';
// const BASE_URL = 'http://localhost:8765';

type FetchOptions = RequestInit & {
    token?: string;
};

export async function apiClient<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const token = Cookies.get('token');
    const headers = new Headers(options.headers);

    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    // Jangan set Content-Type kalau pakai FormData
    const isFormData = options.body instanceof FormData;

    const response = await fetch(BASE_URL + endpoint, {
        ...options,
        headers: headers, // bisa tambahin logic kalau mau auto-set json
        referrerPolicy: 'no-referrer',
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    if (response.status === 204) {
        return null as T;
    }

    const data = await response.json();
    return data as T;
}


