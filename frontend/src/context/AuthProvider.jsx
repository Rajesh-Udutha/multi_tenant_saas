import { useState, useEffect } from 'react';
import { tenant } from '../services/api.js';
import AuthContext from './AuthContext';
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('user');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(
        !!localStorage.getItem('token')
    );

    const [activeTab, setActiveTab] = useState('dashboard');



    const login = (newToken, userData) => {
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
        setLoading(false);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        setLoading(false);
    }
    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        fetch(`http://${tenant}.localhost:8000/api/user`, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            },
        })
            .then(async (res) => {
                if (!res.ok) throw new Error('Token Invalid.');
                return res.json();
            })
            .then((data) => {
                const freshUser = data.user || data;
                setUser(freshUser);
                localStorage.setItem('user', JSON.stringify(freshUser));
            })
            .catch((error) => {
                console.log("Auth check failed:", error);

                if (error.message === "INVALID_TOKEN") {
                    logout();
                }
            })
            .finally(() => setLoading(false));

    }, [token]);


    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout, activeTab, setActiveTab }}>
            {children}
        </AuthContext.Provider>
    );
}