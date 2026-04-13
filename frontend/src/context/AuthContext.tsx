import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import axios from '../lib/axios';
import { isAxiosError } from 'axios';

interface User {
    id: number;
    name: string;
    email: string;
    is_admin: boolean;
    created_at: string;
    avatar_url: string | null;
}

interface LoginData {
    email: string;
    password: string;
    remember?: boolean;
    setErrors: (errors: Record<string, string[]>) => void;
}

interface RegisterData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    setErrors: (errors: Record<string, string[]>) => void;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (data: LoginData) => Promise<any>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: true,
    login: async () => {},
    register: async () => {},
    logout: async () => {},
    refreshUser: async () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const csrf = () => axios.get('/sanctum/csrf-cookie');

    const checkAuth = async () => {
        try {
            const res = await axios.get('/api/user');
            setUser(res.data);
        } catch {
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const login = async ({ email, password, remember, setErrors }: LoginData) => {
        await csrf();
        try {
            await axios.post('/login', { email, password, remember });
            const res = await axios.get('/api/user');
            setUser(res.data);
            return res.data;
        } catch (error: unknown) {
            if (isAxiosError(error) && error.response?.status === 422) {
                setErrors(error.response.data.errors);
            }
            throw error;
        }
    };

    const register = async ({ name, email, password, password_confirmation, setErrors }: RegisterData) => {
        await csrf();
        try {
            await axios.post('/register', { name, email, password, password_confirmation });
            await checkAuth();
        } catch (error: unknown) {
            if (isAxiosError(error) && error.response?.status === 422) {
                setErrors(error.response.data.errors);
            }
            throw error;
        }
    };

    const logout = async () => {
        try {
            await axios.post('/logout');
        } catch (error) {
            console.error(error);
        } finally {
            setUser(null);
            window.location.href = '/login';
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, register, logout, refreshUser: checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
};
