// Servicio de Usuarios con datos simulados y persistencia en localStorage

const STORAGE_KEY = 'helpdesk_users';
const COUNTER_KEY = 'helpdesk_user_counter';

const defaultUsers = [
    {
        id: 1,
        nombre: 'Administrador',
        email: 'admin@mesadeayuda.com',
        rol: 'Jefe de Mesa',
        departamento: 'TI',
        telefono: '+1234567890',
        estado: 'Activo',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff',
        fechaCreacion: '2023-01-01T00:00:00',
    },
    {
        id: 2,
        nombre: 'Juan Pérez',
        email: 'ejecutivo@mesadeayuda.com',
        rol: 'Ejecutivo',
        departamento: 'Soporte Técnico',
        telefono: '+1234567891',
        estado: 'Activo',
        avatar: 'https://ui-avatars.com/api/?name=Juan+Perez&background=10b981&color=fff',
        fechaCreacion: '2023-02-15T00:00:00',
    },
    {
        id: 3,
        nombre: 'María González',
        email: 'area@mesadeayuda.com',
        rol: 'Área',
        departamento: 'Recursos Humanos',
        telefono: '+1234567892',
        estado: 'Activo',
        avatar: 'https://ui-avatars.com/api/?name=Maria+Gonzalez&background=f59e0b&color=fff',
        fechaCreacion: '2023-03-20T00:00:00',
    },
    {
        id: 4,
        nombre: 'Carlos Ramírez',
        email: 'carlos.ramirez@empresa.com',
        rol: 'Área',
        departamento: 'Finanzas',
        telefono: '+1234567893',
        estado: 'Activo',
        avatar: 'https://ui-avatars.com/api/?name=Carlos+Ramirez&background=8b5cf6&color=fff',
        fechaCreacion: '2023-04-10T00:00:00',
    },
    {
        id: 5,
        nombre: 'Ana Martínez',
        email: 'ana.martinez@empresa.com',
        rol: 'Área',
        departamento: 'Marketing',
        telefono: '+1234567894',
        estado: 'Activo',
        avatar: 'https://ui-avatars.com/api/?name=Ana+Martinez&background=ec4899&color=fff',
        fechaCreacion: '2023-05-05T00:00:00',
    },
];

const loadUsersFromStorage = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : defaultUsers;
    } catch (error) {
        console.error('Error cargando usuarios:', error);
        return defaultUsers;
    }
};

const saveUsersToStorage = (users) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
        console.error('Error guardando usuarios:', error);
    }
};

const getUserCounter = () => {
    try {
        const stored = localStorage.getItem(COUNTER_KEY);
        return stored ? parseInt(stored) : 6;
    } catch (error) {
        return 6;
    }
};

const saveUserCounter = (counter) => {
    try {
        localStorage.setItem(COUNTER_KEY, counter.toString());
    } catch (error) {
        console.error('Error guardando contador:', error);
    }
};

let mockUsers = loadUsersFromStorage();
let userIdCounter = getUserCounter();

export const userService = {
    // Obtener todos los usuarios
    getAllUsers: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ data: mockUsers });
            }, 500);
        });
    },

    // Obtener un usuario por ID
    getUserById: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const user = mockUsers.find(u => u.id === parseInt(id));
                if (user) {
                    resolve({ data: user });
                } else {
                    reject({ message: 'Usuario no encontrado' });
                }
            }, 300);
        });
    },

    // Crear un nuevo usuario
    createUser: async (userData) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = {
                    id: userIdCounter++,
                    ...userData,
                    estado: 'Activo',
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.nombre)}&background=random&color=fff`,
                    fechaCreacion: new Date().toISOString(),
                };
                mockUsers.push(newUser);
                saveUsersToStorage(mockUsers);
                saveUserCounter(userIdCounter);
                resolve({ data: newUser });
            }, 500);
        });
    },

    // Actualizar un usuario
    updateUser: async (id, userData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = mockUsers.findIndex(u => u.id === parseInt(id));
                if (index !== -1) {
                    mockUsers[index] = {
                        ...mockUsers[index],
                        ...userData,
                    };
                    saveUsersToStorage(mockUsers);
                    resolve({ data: mockUsers[index] });
                } else {
                    reject({ message: 'Usuario no encontrado' });
                }
            }, 500);
        });
    },

    // Eliminar un usuario
    deleteUser: async (id) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = mockUsers.findIndex(u => u.id === parseInt(id));
                if (index !== -1) {
                    mockUsers.splice(index, 1);
                    saveUsersToStorage(mockUsers);
                    resolve({ message: 'Usuario eliminado exitosamente' });
                } else {
                    reject({ message: 'Usuario no encontrado' });
                }
            }, 300);
        });
    },
};

export default userService;
