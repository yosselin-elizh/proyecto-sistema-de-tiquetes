import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Ticket, CheckCircle, Clock, AlertTriangle, TrendingUp, Users } from 'lucide-react';
import Card from '../components/ui/Card';
import { ticketService } from '../services/ticketService';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const response = await ticketService.getStats();
            setStats(response.data);
        } catch (error) {
            console.error('Error cargando estadísticas:', error);
        } finally {
            setLoading(false);
        }
    };

    const statsCards = [
        {
            title: 'Tickets Abiertos',
            value: stats?.abiertos || 0,
            icon: Ticket,
            color: 'from-blue-500 to-blue-600',
            textColor: 'text-blue-600',
            bgColor: 'bg-blue-50',
        },
        {
            title: 'En Proceso',
            value: stats?.enProceso || 0,
            icon: Clock,
            color: 'from-yellow-500 to-yellow-600',
            textColor: 'text-yellow-600',
            bgColor: 'bg-yellow-50',
        },
        {
            title: 'Cerrados',
            value: stats?.cerrados || 0,
            icon: CheckCircle,
            color: 'from-green-500 to-green-600',
            textColor: 'text-green-600',
            bgColor: 'bg-green-50',
        },
        {
            title: 'Prioridad Alta',
            value: stats?.prioridadAlta || 0,
            icon: AlertTriangle,
            color: 'from-red-500 to-red-600',
            textColor: 'text-red-600',
            bgColor: 'bg-red-50',
        },
    ];

    const chartData = [
        { name: 'Abiertos', value: stats?.abiertos || 0 },
        { name: 'En Proceso', value: stats?.enProceso || 0 },
        { name: 'Cerrados', value: stats?.cerrados || 0 },
    ];

    const COLORS = ['#3b82f6', '#eab308', '#10b981'];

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
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Bienvenido de nuevo, {user?.nombre}</p>
                </div>
                <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg shadow-lg">
                    <TrendingUp size={20} />
                    <span className="font-semibold">Total: {stats?.total || 0} tickets</span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-md border border-gray-100 p-6 card-hover"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                            <div className={`p-4 rounded-xl bg-gradient-to-br ${stat.color}`}>
                                <stat.icon className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center text-sm">
                            <span className={`font-medium ${stat.textColor}`}>
                                {((stat.value / (stats?.total || 1)) * 100).toFixed(1)}%
                            </span>
                            <span className="text-gray-500 ml-2">del total</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Bar Chart */}
                <Card title="Distribución de Tickets" className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                }}
                            />
                            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Pie Chart */}
                <Card title="Estado de Tickets" className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card title="Actividad Reciente" subtitle="Últimos tickets creados">
                <div className="space-y-4">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                    <Ticket className="w-5 h-5 text-primary-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Ticket #{item}</p>
                                    <p className="text-sm text-gray-500">Hace {item} hora(s)</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                Abierto
                            </span>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;
