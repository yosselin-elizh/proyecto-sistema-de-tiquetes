import React from 'react';
import { Building2, Users, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';

const Areas = () => {
    const areas = [
        {
            id: 1,
            nombre: 'Tecnología de la Información',
            responsable: 'Juan Pérez',
            empleados: 12,
            ticketsAbiertos: 8,
            ticketsCerrados: 45,
            color: 'from-blue-500 to-blue-600',
        },
        {
            id: 2,
            nombre: 'Recursos Humanos',
            responsable: 'María González',
            empleados: 8,
            ticketsAbiertos: 3,
            ticketsCerrados: 28,
            color: 'from-green-500 to-green-600',
        },
        {
            id: 3,
            nombre: 'Finanzas',
            responsable: 'Carlos Ramírez',
            empleados: 10,
            ticketsAbiertos: 5,
            ticketsCerrados: 32,
            color: 'from-purple-500 to-purple-600',
        },
        {
            id: 4,
            nombre: 'Marketing',
            responsable: 'Ana Martínez',
            empleados: 15,
            ticketsAbiertos: 6,
            ticketsCerrados: 41,
            color: 'from-pink-500 to-pink-600',
        },
        {
            id: 5,
            nombre: 'Operaciones',
            responsable: 'Luis Torres',
            empleados: 20,
            ticketsAbiertos: 10,
            ticketsCerrados: 67,
            color: 'from-orange-500 to-orange-600',
        },
        {
            id: 6,
            nombre: 'Ventas',
            responsable: 'Patricia Gómez',
            empleados: 18,
            ticketsAbiertos: 7,
            ticketsCerrados: 53,
            color: 'from-indigo-500 to-indigo-600',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Áreas</h1>
                <p className="text-gray-500 mt-1">Gestión de departamentos y áreas de la organización</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Total de Áreas</p>
                            <p className="text-3xl font-bold text-gray-900">{areas.length}</p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                            <Building2 className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Total de Empleados</p>
                            <p className="text-3xl font-bold text-gray-900">
                                {areas.reduce((sum, area) => sum + area.empleados, 0)}
                            </p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
                            <Users className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Tickets Activos</p>
                            <p className="text-3xl font-bold text-gray-900">
                                {areas.reduce((sum, area) => sum + area.ticketsAbiertos, 0)}
                            </p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
                            <TrendingUp className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {areas.map((area) => (
                    <div
                        key={area.id}
                        className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden card-hover"
                    >
                        {/* Header con gradiente */}
                        <div className={`bg-gradient-to-r ${area.color} p-6 text-white`}>
                            <div className="flex items-center justify-between mb-2">
                                <Building2 size={32} />
                                <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                                    ID: {area.id}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold">{area.nombre}</h3>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-4">
                            <div className="flex items-center text-gray-700">
                                <Users size={18} className="mr-2 text-gray-400" />
                                <span className="text-sm">
                                    <strong>Responsable:</strong> {area.responsable}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-blue-50 rounded-lg p-3">
                                    <p className="text-xs text-blue-600 font-medium mb-1">Empleados</p>
                                    <p className="text-2xl font-bold text-blue-700">{area.empleados}</p>
                                </div>
                                <div className="bg-yellow-50 rounded-lg p-3">
                                    <p className="text-xs text-yellow-600 font-medium mb-1">Tickets Abiertos</p>
                                    <p className="text-2xl font-bold text-yellow-700">{area.ticketsAbiertos}</p>
                                </div>
                            </div>

                            <div className="bg-green-50 rounded-lg p-3">
                                <p className="text-xs text-green-600 font-medium mb-1">Tickets Resueltos</p>
                                <p className="text-2xl font-bold text-green-700">{area.ticketsCerrados}</p>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Tasa de resolución</span>
                                    <span className="font-bold text-green-600">
                                        {(
                                            (area.ticketsCerrados / (area.ticketsCerrados + area.ticketsAbiertos)) *
                                            100
                                        ).toFixed(1)}
                                        %
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Areas;
