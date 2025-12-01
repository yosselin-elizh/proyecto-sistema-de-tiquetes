import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../ui/Button';

const UserForm = ({ user, onSubmit, onCancel }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: user || {
            nombre: '',
            email: '',
            rol: 'Área',
            departamento: '',
            telefono: '',
            estado: 'Activo',
        },
    });

    const [loading, setLoading] = useState(false);

    const onFormSubmit = async (data) => {
        setLoading(true);
        try {
            await onSubmit(data);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre Completo <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register('nombre', { required: 'El nombre es requerido' })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Ingrese el nombre completo"
                    />
                    {errors.nombre && (
                        <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        {...register('email', {
                            required: 'El email es requerido',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Email inválido',
                            },
                        })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="usuario@ejemplo.com"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teléfono <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register('telefono', { required: 'El teléfono es requerido' })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="+1234567890"
                    />
                    {errors.telefono && (
                        <p className="mt-1 text-sm text-red-600">{errors.telefono.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rol <span className="text-red-500">*</span>
                    </label>
                    <select
                        {...register('rol')}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="Área">Área</option>
                        <option value="Ejecutivo">Ejecutivo</option>
                        <option value="Jefe de Mesa">Jefe de Mesa</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Departamento <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register('departamento', { required: 'El departamento es requerido' })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Ej: Recursos Humanos"
                    />
                    {errors.departamento && (
                        <p className="mt-1 text-sm text-red-600">{errors.departamento.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Estado
                    </label>
                    <select
                        {...register('estado')}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="Activo">Activo</option>
                        <option value="Inactivo">Inactivo</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Guardando...' : user ? 'Actualizar' : 'Crear Usuario'}
                </Button>
            </div>
        </form>
    );
};

export default UserForm;
