import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie'

interface TokenPayload {
    id: number;
    email: string;
    business_id: string | null;
    exp: number;
}

export function getToken(): string | null {
    return Cookies.get('token') || null
}

export function isTokenValid(): boolean {
    const token = getToken();
    if (!token) return false;

    try {
        const decoded = jwtDecode<TokenPayload>(token);
        const now = Date.now() / 1000
        return decoded.exp > now
    } catch (error) {
        return false
    }
}

export function logout() {
    Cookies.remove('token');
    window.location.href = '/sign-in'; // Ganti sesuai route login kamu
}