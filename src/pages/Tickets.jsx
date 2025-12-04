import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Eye, Edit, Trash2, MoreVertical, RotateCcw, Archive, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { ticketService } from '../services/ticketService';
import TicketForm from '../components/tickets/TicketForm';
import TicketDetail from '../components/tickets/TicketDetail';
import Toast from '../components/ui/Toast';
import { useAuth } from '../context/AuthContext';

const Tickets = () => {
    const { user } = useAuth();
    const [tickets, setTickets] = useState([]);
    const [filteredTickets, setFilteredTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('Todos');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [toast, setToast] = useState(null); // { message, type }
    const [showDeleted, setShowDeleted] = useState(false);
    const [sortColumn, setSortColumn] = useState('id'); // Columna por defecto
    const [sortDirection, setSortDirection] = useState('asc'); // 'asc' o 'desc'

    useEffect(() => {
        loadTickets();

        // Polling para actualizar tickets automáticamente cada 10 segundos
        const interval = setInterval(() => {
            loadTickets();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        loadTickets();
    }, [showDeleted]); // Recargar cuando cambia el modo papelera

    useEffect(() => {
        filterTickets();
    }, [tickets, searchTerm, filterStatus, sortColumn, sortDirection]);

    const loadTickets = async () => {
        try {
            const response = await ticketService.getAllTickets(showDeleted);
            setTickets(response.data);
        } catch (error) {
            console.error('Error cargando tickets:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterTickets = () => {
        let filtered = tickets;

        if (searchTerm) {
            filtered = filtered.filter(
                (ticket) =>
                    ticket.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    ticket.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    ticket.solicitante.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (filterStatus !== 'Todos') {
            filtered = filtered.filter((ticket) => ticket.estado === filterStatus);
        }

        // Ordenamiento
        const sorted = [...filtered].sort((a, b) => {
            let aValue, bValue;

            switch (sortColumn) {
                case 'id':
                    aValue = a.id;
                    bValue = b.id;
                    break;
                case 'titulo':
                    aValue = a.titulo.toLowerCase();
                    bValue = b.titulo.toLowerCase();
                    break;
                case 'solicitante':
                    aValue = a.solicitante.toLowerCase();
                    bValue = b.solicitante.toLowerCase();
                    break;
                case 'estado':
                    aValue = a.estado.toLowerCase();
                    bValue = b.estado.toLowerCase();
                    break;
                case 'prioridad':
                    // Ordenar prioridad: Alta > Media > Baja
                    const prioridadOrder = { 'Alta': 3, 'Media': 2, 'Baja': 1 };
                    aValue = prioridadOrder[a.prioridad] || 0;
                    bValue = prioridadOrder[b.prioridad] || 0;
                    break;
                default:
                    aValue = a.id;
                    bValue = b.id;
            }

            if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });

        setFilteredTickets(sorted);
    };

    const handleSort = (column) => {
        if (sortColumn === column) {
            // Si ya está ordenando por esta columna, cambiar dirección
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            // Si es una columna nueva, ordenar ascendente
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const handleCreateTicket = async (ticketData) => {
        try {
            await ticketService.createTicket(ticketData);
            await loadTickets();
            setIsCreateModalOpen(false);
            setToast({ message: 'Ticket creado correctamente', type: 'success' });
        } catch (error) {
            console.error('Error creando ticket:', error);
            setToast({ message: 'Error al crear el ticket', type: 'error' });
        }
    };

    const handleUpdateTicket = async (ticketData) => {
        try {
            await ticketService.updateTicket(selectedTicket.id, ticketData);
            await loadTickets();
            setIsEditModalOpen(false);
            setSelectedTicket(null);
            setToast({ message: 'Ticket actualizado correctamente', type: 'success' });
        } catch (error) {
            console.error('Error actualizando ticket:', error);
            setToast({ message: 'Error al actualizar el ticket', type: 'error' });
        }
    };

    const handleDeleteTicket = async (id) => {
        if (window.confirm('¿Estás seguro de mover este ticket a la papelera?')) {
            try {
                await ticketService.deleteTicket(id);
                await loadTickets();
                setToast({ message: 'Ticket movido a la papelera', type: 'success' });
            } catch (error) {
                console.error('Error eliminando ticket:', error);
                setToast({ message: 'Error al eliminar el ticket', type: 'error' });
            }
        }
    };

    const handleRestoreTicket = async (id) => {
        try {
            await ticketService.restoreTicket(id);
            await loadTickets();
            setToast({ message: 'Ticket restaurado correctamente', type: 'success' });
        } catch (error) {
            console.error('Error restaurando ticket:', error);
            setToast({ message: 'Error al restaurar el ticket', type: 'error' });
        }
    };

    const handleViewTicket = (ticket) => {
        setSelectedTicket(ticket);
        setIsDetailModalOpen(true);
    };

    const handleEditTicket = (ticket) => {
        setSelectedTicket(ticket);
        setIsEditModalOpen(true);
    };

    const getStatusColor = (status) => {
        const colors = {
            Abierto: 'bg-blue-100 text-blue-700',
            'En Proceso': 'bg-yellow-100 text-yellow-700',
            Cerrado: 'bg-green-100 text-green-700',
        };
        return colors[status] || 'bg-gray-100 text-gray-700';
    };

    const getPriorityColor = (priority) => {
        const colors = {
            Alta: 'bg-red-100 text-red-700',
            Media: 'bg-yellow-100 text-yellow-700',
            Baja: 'bg-green-100 text-green-700',
        };
        return colors[priority] || 'bg-gray-100 text-gray-700';
    };

    const renderSortIcon = (column) => {
        if (sortColumn !== column) {
            return <ArrowUpDown size={16} className="text-gray-400" />;
        }
        return sortDirection === 'asc'
            ? <ArrowUp size={16} className="text-primary-600" />
            : <ArrowDown size={16} className="text-primary-600" />;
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
                    <h1 className="text-3xl font-bold text-gray-900">Tickets</h1>
                    <p className="text-gray-500 mt-1">Gestiona todos los tickets del sistema</p>
                </div>
                <div className="flex space-x-3">
                    <Button
                        variant="outline"
                        onClick={() => setShowDeleted(!showDeleted)}
                        className={`flex items-center space-x-2 ${showDeleted ? 'bg-red-50 border-red-200 text-red-700' : ''}`}
                    >
                        {showDeleted ? <RotateCcw size={20} /> : <Trash2 size={20} />}
                        <span>{showDeleted ? 'Ver Activos' : 'Papelera'}</span>
                    </Button>
                    {!showDeleted && (
                        <Button
                            variant="primary"
                            onClick={() => setIsCreateModalOpen(true)}
                            className="flex items-center space-x-2"
                        >
                            <Plus size={20} />
                            <span>Nuevo Ticket</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Filters */}
            <Card>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        placeholder="Buscar tickets..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                    />
                    <div className="flex items-center space-x-2">
                        <Filter size={20} className="text-gray-400" />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="Todos">Todos los estados</option>
                            <option value="Abierto">Abierto</option>
                            <option value="En Proceso">En Proceso</option>
                            <option value="Cerrado">Cerrado</option>
                        </select>
                    </div>
                </div>
            </Card>

            {/* Tickets Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th
                                    className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => handleSort('id')}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span>ID</span>
                                        {renderSortIcon('id')}
                                    </div>
                                </th>
                                <th
                                    className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => handleSort('titulo')}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span>Título</span>
                                        {renderSortIcon('titulo')}
                                    </div>
                                </th>
                                <th
                                    className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => handleSort('solicitante')}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span>Solicitante</span>
                                        {renderSortIcon('solicitante')}
                                    </div>
                                </th>
                                <th
                                    className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => handleSort('estado')}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span>Estado</span>
                                        {renderSortIcon('estado')}
                                    </div>
                                </th>
                                <th
                                    className="text-left py-3 px-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => handleSort('prioridad')}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span>Prioridad</span>
                                        {renderSortIcon('prioridad')}
                                    </div>
                                </th>
                                {user?.rol !== 'Ejecutivo' && (
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Asignado a</th>
                                )}
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTickets.map((ticket) => (
                                <tr
                                    key={ticket.id}
                                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                                >
                                    <td className="py-3 px-4 text-gray-900 font-medium">#{ticket.id}</td>
                                    <td className="py-3 px-4">
                                        <p className="font-medium text-gray-900">{ticket.titulo}</p>
                                        <p className="text-sm text-gray-500 truncate max-w-xs">
                                            {ticket.descripcion}
                                        </p>
                                    </td>
                                    <td className="py-3 px-4 text-gray-700">{ticket.solicitante}</td>
                                    <td className="py-3 px-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                                ticket.estado
                                            )}`}
                                        >
                                            {ticket.estado}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                                                ticket.prioridad
                                            )}`}
                                        >
                                            {ticket.prioridad}
                                        </span>
                                    </td>
                                    {user?.rol !== 'Ejecutivo' && (
                                        <td className="py-3 px-4">
                                            <div className="text-gray-700">
                                                {['Jefe de Mesa', 'Área'].includes(user?.rol) ? (
                                                    <>
                                                        <p className="font-medium">{ticket.areaAsignada || 'Sin asignar'}</p>
                                                        {ticket.asignadoA && ticket.areaAsignada && (
                                                            <p className="text-xs text-gray-500">Resp: {ticket.asignadoA}</p>
                                                        )}
                                                    </>
                                                ) : (
                                                    <>
                                                        <p className="font-medium">{ticket.asignadoA || 'Sin asignar'}</p>
                                                        {ticket.areaAsignada && (
                                                            <p className="text-xs text-gray-500">({ticket.areaAsignada})</p>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    )}
                                    <td className="py-3 px-4">
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleViewTicket(ticket)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Ver detalles"
                                            >
                                                <Eye size={18} />
                                            </button>

                                            {!showDeleted ? (
                                                <>
                                                    <button
                                                        onClick={() => handleEditTicket(ticket)}
                                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Editar"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteTicket(ticket.id)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Mover a papelera"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    onClick={() => handleRestoreTicket(ticket.id)}
                                                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                    title="Restaurar ticket"
                                                >
                                                    <RotateCcw size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredTickets.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No se encontraron tickets</p>
                        </div>
                    )}
                </div>
            </Card>

            {/* Create Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Crear Nuevo Ticket"
                size="lg"
            >
                <TicketForm onSubmit={handleCreateTicket} onCancel={() => setIsCreateModalOpen(false)} />
            </Modal>

            {/* Edit Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Editar Ticket"
                size="lg"
            >
                <TicketForm
                    ticket={selectedTicket}
                    onSubmit={handleUpdateTicket}
                    onCancel={() => setIsEditModalOpen(false)}
                />
            </Modal>

            {/* Detail Modal */}
            <Modal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                title="Detalles del Ticket"
                size="lg"
            >
                <TicketDetail ticket={selectedTicket} />
            </Modal>
            {/* Toast Notification */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default Tickets;
