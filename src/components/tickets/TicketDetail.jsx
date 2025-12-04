import React from 'react';
import { Calendar, User, Tag, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const TicketDetail = ({ ticket }) => {
    const { user } = useAuth();
    if (!ticket) return null;

    const getStatusIcon = (status) => {
        const icons = {
            Abierto: AlertCircle,
            'En Proceso': Clock,
            Cerrado: CheckCircle,
        };
        return icons[status] || AlertCircle;
    };

    const getStatusColor = (status) => {
        const colors = {
            Abierto: 'text-blue-600 bg-blue-50',
            'En Proceso': 'text-yellow-600 bg-yellow-50',
            Cerrado: 'text-green-600 bg-green-50',
        };
        return colors[status] || 'text-gray-600 bg-gray-50';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            Alta: 'text-red-600 bg-red-50',
            Media: 'text-yellow-600 bg-yellow-50',
            Baja: 'text-green-600 bg-green-50',
        };
        return colors[priority] || 'text-gray-600 bg-gray-50';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const StatusIcon = getStatusIcon(ticket.estado);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900">{ticket.titulo}</h3>
                    <p className="text-gray-500 mt-1">Ticket #{ticket.id}</p>
                </div>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${getStatusColor(ticket.estado)}`}>
                    <StatusIcon size={20} />
                    <span className="font-semibold">{ticket.estado}</span>
                </div>
            </div>

            {/* Description */}
            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Descripción</h4>
                <p className="text-gray-700">{ticket.descripcion}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-lg ${getPriorityColor(ticket.prioridad)}`}>
                        <AlertCircle size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Prioridad</p>
                        <p className="font-semibold text-gray-900">{ticket.prioridad}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
                        <Tag size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Categoría</p>
                        <p className="font-semibold text-gray-900">{ticket.categoria}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                        <User size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Solicitante</p>
                        <p className="font-semibold text-gray-900">{ticket.solicitante}</p>
                    </div>
                </div>

                {user?.rol !== 'Ejecutivo' && (
                    <>
                        <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                            <div className="p-2 rounded-lg bg-green-50 text-green-600">
                                <User size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Asignado a</p>
                                <p className="font-semibold text-gray-900">{ticket.asignadoA || 'Sin asignar'}</p>
                            </div>
                        </div>

                        {ticket.areaAsignada && (
                            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
                                    <Tag size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Área Asignada</p>
                                    <p className="font-semibold text-gray-900">{ticket.areaAsignada}</p>
                                </div>
                            </div>
                        )}
                    </>
                )}

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                        <Calendar size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Fecha de Creación</p>
                        <p className="font-semibold text-gray-900">{formatDate(ticket.fechaCreacion)}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="p-2 rounded-lg bg-orange-50 text-orange-600">
                        <Calendar size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Última Actualización</p>
                        <p className="font-semibold text-gray-900">{formatDate(ticket.fechaActualizacion)}</p>
                    </div>
                </div>
            </div>

            {/* Solution (if closed) */}
            {ticket.estado === 'Cerrado' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900 mb-2 flex items-center">
                        <CheckCircle size={20} className="mr-2" />
                        {ticket.solucion ? 'Solución' : 'Ticket Cerrado'}
                    </h4>
                    {ticket.solucion && (
                        <p className="text-green-800 mb-2">{ticket.solucion}</p>
                    )}
                    {ticket.resueltoPor && (
                        <p className="text-sm text-green-700 font-medium">
                            ✅ Resuelto por: {ticket.resueltoPor}
                        </p>
                    )}
                    {ticket.fechaCierre && (
                        <p className="text-sm text-green-600 mt-2">
                            Cerrado el {formatDate(ticket.fechaCierre)}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default TicketDetail;
