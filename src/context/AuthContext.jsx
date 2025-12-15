import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('food-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simple mock validation
                if (email.includes('@') && password.length >= 6) {
                    const userData = {
                        name: email.split('@')[0],
                        email: email,
                        avatar: 'https://ui-avatars.com/api/?name=' + email.split('@')[0] + '&background=FF4B2B&color=fff'
                    };
                    setUser(userData);
                    localStorage.setItem('food-user', JSON.stringify(userData));
                    resolve(userData);
                } else {
                    reject('Invalid credentials (password must be 6+ chars)');
                }
            }, 1000); // Simulate network delay
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('food-user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
