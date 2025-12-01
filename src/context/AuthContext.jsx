import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Verificar si hay un usuario guardado en localStorage
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Simulación de login - En producción esto haría una llamada a la API
        const mockUsers = [
            {
                id: 1,
                email: 'admin@mesadeayuda.com',
                password: 'admin123',
                nombre: 'Administrador',
                rol: 'Jefe de Mesa',
                avatar: 'https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff'
            },
            {
                id: 2,
                email: 'ejecutivo@mesadeayuda.com',
                password: 'ejecutivo123',
                nombre: 'Juan Pérez',
                rol: 'Ejecutivo',
                avatar: 'https://ui-avatars.com/api/?name=Juan+Perez&background=10b981&color=fff'
            },
            {
                id: 3,
                email: 'area@mesadeayuda.com',
                password: 'area123',
                nombre: 'María González',
                rol: 'Área',
                avatar: 'https://ui-avatars.com/api/?name=Maria+Gonzalez&background=f59e0b&color=fff'
            }
        ];

        const foundUser = mockUsers.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('user', JSON.stringify(userWithoutPassword));
            localStorage.setItem('token', 'mock-jwt-token-' + foundUser.id);
            return { success: true, user: userWithoutPassword };
        }

        return { success: false, error: 'Credenciales inválidas' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    const value = {
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
