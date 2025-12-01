import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Mail, Phone } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { userService } from '../services/userService';
import UserForm from '../components/users/UserForm';

const Usuarios = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        loadUsers();
    }, []);

    useEffect(() => {
        filterUsers();
    }, [users, searchTerm]);

    const loadUsers = async () => {
        try {
            const response = await userService.getAllUsers();
            setUsers(response.data);
        } catch (error) {
            console.error('Error cargando usuarios:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterUsers = () => {
        let filtered = users;

        if (searchTerm) {
            filtered = filtered.filter(
                (user) =>
                    user.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.departamento.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredUsers(filtered);
    };

    const handleCreateUser = async (userData) => {
        try {
            await userService.createUser(userData);
            await loadUsers();
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error('Error creando usuario:', error);
        }
    };

    const handleUpdateUser = async (userData) => {
        try {
            await userService.updateUser(selectedUser.id, userData);
            await loadUsers();
            setIsEditModalOpen(false);
            setSelectedUser(null);
        } catch (error) {
            console.error('Error actualizando usuario:', error);
        }
    };

    const handleDeleteUser = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
            try {
                await userService.deleteUser(id);
                await loadUsers();
            } catch (error) {
                console.error('Error eliminando usuario:', error);
            }
        }
    };

    const handleEditUser = (user) => {
        setSelectedUser(user);
        setIsEditModalOpen(true);
    };

    const getRoleColor = (role) => {
        const colors = {
            'Jefe de Mesa': 'bg-purple-100 text-purple-700',
            Ejecutivo: 'bg-blue-100 text-blue-700',
            Área: 'bg-green-100 text-green-700',
        };
        return colors[role] || 'bg-gray-100 text-gray-700';
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Usuarios</h1>
                    <p className="text-gray-500 mt-1">Gestiona los usuarios del sistema</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center space-x-2"
                >
                    <Plus size={20} />
                    <span>Nuevo Usuario</span>
                </Button>
            </div>

            {/* Search */}
            <Card>
                <Input
                    placeholder="Buscar usuarios por nombre, email o departamento..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={Search}
                />
            </Card>

            {/* Users Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUsers.map((user) => (
                    <div
                        key={user.id}
                        className="bg-white rounded-xl shadow-md border border-gray-100 p-6 card-hover"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <img
                                src={user.avatar}
                                alt={user.nombre}
                                className="w-16 h-16 rounded-full ring-4 ring-primary-50"
                            />
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleEditUser(user)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Editar"
                                >
                                    <Edit size={18} />
                                </button>
                                <button
                                    onClick={() => handleDeleteUser(user.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Eliminar"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-1">{user.nombre}</h3>
                        <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${getRoleColor(
                                user.rol
                            )}`}
                        >
                            {user.rol}
                        </span>

                        <div className="space-y-2 text-sm">
                            <div className="flex items-center text-gray-600">
                                <Mail size={16} className="mr-2" />
                                <span className="truncate">{user.email}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                                <Phone size={16} className="mr-2" />
                                <span>{user.telefono}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                                <span className="font-medium mr-2">Departamento:</span>
                                <span>{user.departamento}</span>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <span
                                className={`text-xs font-medium ${user.estado === 'Activo' ? 'text-green-600' : 'text-red-600'
                                    }`}
                            >
                                ● {user.estado}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {filteredUsers.length === 0 && (
                <Card>
                    <div className="text-center py-12">
                        <p className="text-gray-500">No se encontraron usuarios</p>
                    </div>
                </Card>
            )}

            {/* Create Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Crear Nuevo Usuario"
                size="lg"
            >
                <UserForm onSubmit={handleCreateUser} onCancel={() => setIsCreateModalOpen(false)} />
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Editar Usuario"
                size="lg"
            >
                <UserForm
                    user={selectedUser}
                    onSubmit={handleUpdateUser}
                    onCancel={() => setIsEditModalOpen(false)}
                />
            </Modal>
        </div>
    );
};

export default Usuarios;
