import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { areaService } from '../../services/areaService';

const TicketForm = ({ ticket, onSubmit, onCancel }) => {
    const { user } = useAuth();
    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            titulo: '',
            descripcion: '',
            prioridad: 'Media',
            categoria: 'Sistema',
            solicitante: '',
            areaAsignada: '',
        },
    });

    const [loading, setLoading] = useState(false);
    const [areas, setAreas] = useState([]);

    // Cargar áreas al montar el componente
    useEffect(() => {
        const loadAreas = async () => {
            try {
                const response = await areaService.getAllAreas();
                setAreas(response.data);
            } catch (error) {
                console.error('Error cargando áreas:', error);
            }
        };
        loadAreas();
    }, []);

    // Actualizar formulario cuando cambia el ticket
    useEffect(() => {
        if (ticket) {
            // Crear una copia del ticket para resetear el formulario
            const formData = { ...ticket };

            // Si hay área asignada (nombre), convertir a ID para el select
            if (ticket.areaAsignada && areas.length > 0) {
                const areaEncontrada = areas.find(area => area.nombre === ticket.areaAsignada);
                if (areaEncontrada) {
                    formData.areaAsignada = areaEncontrada.id.toString();
                }
            }

            // Resetear todo el formulario con los nuevos valores
            reset(formData);
        }
    }, [ticket, areas, reset]);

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
                        Título <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register('titulo', { required: 'El título es requerido' })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Ingrese el título del ticket"
                    />
                    {errors.titulo && (
                        <p className="mt-1 text-sm text-red-600">{errors.titulo.message}</p>
                    )}
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Descripción <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        {...register('descripcion', { required: 'La descripción es requerida' })}
                        rows={4}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Describa el problema o solicitud"
                    />
                    {errors.descripcion && (
                        <p className="mt-1 text-sm text-red-600">{errors.descripcion.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prioridad <span className="text-red-500">*</span>
                    </label>
                    <select
                        {...register('prioridad')}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="Baja">Baja</option>
                        <option value="Media">Media</option>
                        <option value="Alta">Alta</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Categoría <span className="text-red-500">*</span>
                    </label>
                    <select
                        {...register('categoria')}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="Sistema">Sistema</option>
                        <option value="Hardware">Hardware</option>
                        <option value="Software">Software</option>
                        <option value="Accesos">Accesos</option>
                        <option value="Email">Email</option>
                        <option value="Red">Red</option>
                        <option value="Otro">Otro</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Solicitante <span className="text-red-500">*</span>
                    </label>
                    <input
                        {...register('solicitante', { required: 'El solicitante es requerido' })}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Nombre del solicitante"
                    />
                    {errors.solicitante && (
                        <p className="mt-1 text-sm text-red-600">{errors.solicitante.message}</p>
                    )}
                </div>

                {/* Solo el Jefe de Mesa puede asignar tickets */}
                {user?.rol === 'Jefe de Mesa' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Asignar a Área
                        </label>
                        <select
                            {...register('areaAsignada')}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="">Sin asignar</option>
                            {areas.map((area) => (
                                <option key={area.id} value={area.id}>
                                    {area.nombre} - {area.responsable}
                                </option>
                            ))}
                        </select>
                        <p className="mt-1 text-xs text-gray-500">
                            El ticket será asignado automáticamente al responsable del área seleccionada
                        </p>
                    </div>
                )}

                {ticket && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Estado
                        </label>
                        <select
                            {...register('estado')}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="Abierto">Abierto</option>
                            <option value="En Proceso">En Proceso</option>
                            <option value="Cerrado">Cerrado</option>
                        </select>
                    </div>
                )}
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Guardando...' : ticket ? 'Actualizar' : 'Crear Ticket'}
                </Button>
            </div>
        </form>
    );
};

export default TicketForm;
